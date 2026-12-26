"""
Global Cyber Threat Intelligence Map Generator for BytesEncrypt
Adapted from LiveThreatMap-dashboard (MIT License, Copyright (c) 2025 Ravindu Mahel)
https://github.com/RavinduRathnayaka/LiveThreatMap-dashboard
Base world map attribution: Fla-shop.com (CC-BY-4.0)
"""

import datetime
import ipaddress
import json
import os
import random
import re
import requests
import shodan

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
REPO_ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, "..", ".."))

SHODAN_API_KEY = os.environ.get("SHODAN_API_KEY")
OUTPUT_SVG_FILENAME = os.environ.get(
    "OUTPUT_SVG_FILENAME",
    os.path.join(REPO_ROOT, "public", "threat-map.svg"),
)
OUTPUT_META_FILENAME = os.environ.get(
    "OUTPUT_META_FILENAME",
    os.path.join(REPO_ROOT, "public", "threat-map-meta.json"),
)
SHODAN_QUERY = "has_vuln:true"
NUMBER_OF_RESULTS_TO_FETCH = 200
IPS_PER_CONTINENT = 10
FALLBACK_IPS_TO_FETCH = 100

SVG_WIDTH = 2000
SVG_HEIGHT = 1280

CONTINENT_TARGETS = {
    "North America": (41.8781, -87.6298),
    "Europe": (50.1109, 8.6821),
    "Asia": (22.3193, 114.1694),
    "South America": (-23.5505, -46.6333),
    "Africa": (6.5244, 3.3792),
    "Oceania": (-33.8688, 151.2093),
}

COUNTRY_TO_CONTINENT = {
    "US": "North America", "CA": "North America", "MX": "North America", "GL": "North America",
    "GT": "North America", "CR": "North America", "PA": "North America",
    "AR": "South America", "BR": "South America", "BO": "South America", "CL": "South America",
    "CO": "South America", "EC": "South America", "PY": "South America", "PE": "South America",
    "UY": "South America", "VE": "South America",
    "AL": "Europe", "AD": "Europe", "AM": "Europe", "AT": "Europe", "BY": "Europe",
    "BE": "Europe", "BA": "Europe", "BG": "Europe", "CH": "Europe", "CY": "Europe",
    "CZ": "Europe", "DE": "Europe", "DK": "Europe", "EE": "Europe", "ES": "Europe",
    "FI": "Europe", "FR": "Europe", "GB": "Europe", "GE": "Europe", "GR": "Europe",
    "HR": "Europe", "HU": "Europe", "IE": "Europe", "IS": "Europe", "IT": "Europe",
    "LT": "Europe", "LU": "Europe", "LV": "Europe", "MC": "Europe", "MK": "Europe",
    "MT": "Europe", "NO": "Europe", "NL": "Europe", "PL": "Europe", "PT": "Europe",
    "RO": "Europe", "RS": "Europe", "RU": "Europe", "SE": "Europe", "SI": "Europe",
    "SK": "Europe", "SM": "Europe", "UA": "Europe", "VA": "Europe",
    "CN": "Asia", "HK": "Asia", "IN": "Asia", "ID": "Asia", "IR": "Asia",
    "IQ": "Asia", "JP": "Asia", "KG": "Asia", "KH": "Asia", "KP": "Asia",
    "KR": "Asia", "KZ": "Asia", "LA": "Asia", "LK": "Asia", "MM": "Asia",
    "MN": "Asia", "MY": "Asia", "NP": "Asia", "PH": "Asia", "PK": "Asia",
    "SA": "Asia", "SG": "Asia", "TH": "Asia", "TJ": "Asia", "TM": "Asia",
    "TR": "Asia", "TW": "Asia", "UZ": "Asia", "VN": "Asia", "AE": "Asia",
    "IL": "Asia", "QA": "Asia", "OM": "Asia",
    "AU": "Oceania", "NZ": "Oceania", "FJ": "Oceania", "PG": "Oceania",
    "DZ": "Africa", "AO": "Africa", "BW": "Africa", "BI": "Africa", "CM": "Africa",
    "CF": "Africa", "TD": "Africa", "CG": "Africa", "CD": "Africa", "DJ": "Africa",
    "EG": "Africa", "GQ": "Africa", "ET": "Africa", "GA": "Africa", "GM": "Africa",
    "GH": "Africa", "GN": "Africa", "KE": "Africa", "LS": "Africa", "LR": "Africa",
    "LY": "Africa", "MG": "Africa", "MW": "Africa", "ML": "Africa", "MR": "Africa",
    "MA": "Africa", "MZ": "Africa", "NA": "Africa", "NE": "Africa", "NG": "Africa",
    "RW": "Africa", "SN": "Africa", "SL": "Africa", "SO": "Africa", "ZA": "Africa",
    "SS": "Africa", "SD": "Africa", "TZ": "Africa", "TG": "Africa", "TN": "Africa",
    "UG": "Africa", "ZM": "Africa", "ZW": "Africa",
}

# Vibrant multi-color threat markers & comet trails inspired by LiveThreatMap-dashboard
MARKER_COLORS = ["#00D26A", "#EC4899", "#06B6D4", "#F59E0B", "#F97316", "#0B4FF0"]
MAP_BG_COLOR = "#F4F8FF"
MAP_LAND_FILL = "#E4EDFC"
MAP_LAND_STROKE = "#B8CDF0"
MAP_BOUNDARY_STROKE = "#94B0E3"
ARC_STROKE_COLOR = "#0B4FF0"
NAVY_TEXT = "#040F29"
SLATE_TEXT = "#1E293B"


def find_background_svg():
    path = os.path.join(SCRIPT_DIR, "map.svg")
    if os.path.exists(path):
        print(f"Found background SVG: {path}")
        return path
    print("Warning: No 'map.svg' found in scripts/threat-map.")
    return None


def get_ips_from_shodan():
    if not SHODAN_API_KEY:
        print("Shodan API key not found.")
        return None
    print("Fetching vulnerable-host observations from Shodan by continent...")
    try:
        api = shodan.Shodan(SHODAN_API_KEY)
        results = api.search(SHODAN_QUERY, limit=NUMBER_OF_RESULTS_TO_FETCH)
        continent_ips = {name: [] for name in CONTINENT_TARGETS.keys()}

        for result in results.get("matches", []):
            country_code = result.get("location", {}).get("country_code")
            continent = COUNTRY_TO_CONTINENT.get(country_code)

            if continent and len(continent_ips[continent]) < IPS_PER_CONTINENT:
                ip = result.get("ip_str")
                port = result.get("port", "N/A")
                vulns = list(result.get("vulns", {}).keys())
                cve = vulns[0] if vulns else "Exposed Service"
                if ip and not any(d["ip"] == ip for d in continent_ips[continent]):
                    continent_ips[continent].append(
                        {
                            "ip": ip,
                            "port": port,
                            "cve": cve,
                            "continent": continent,
                            "country": result.get("location", {}).get("country_name", "Unknown"),
                        }
                    )

        total = sum(len(v) for v in continent_ips.values())
        print(f"Collected {total} Shodan host observations.")
        return continent_ips if total > 0 else None
    except shodan.APIError as e:
        msg = str(e)
        if "rate limit" in msg.lower() or "429" in msg:
            print("Shodan API rate limit reached; falling back to public feed.")
        else:
            print("Shodan API error occurred; falling back to public feed.")
        return None
    except Exception as e:
        print(f"Unexpected Shodan client error ({type(e).__name__}); falling back to public feed.")
        return None


def get_ips_from_fallback():
    print("Fetching public IP feed as fallback...")
    url = "https://lists.blocklist.de/lists/all.txt"
    try:
        response = requests.get(url, timeout=15)
        response.raise_for_status()
        all_lines = response.text.splitlines()
        ipv4_list = []
        for line in all_lines:
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            try:
                ip_obj = ipaddress.ip_address(line)
                if ip_obj.version == 4:
                    ipv4_list.append(str(ip_obj))
            except ValueError:
                continue

        sample_size = min(FALLBACK_IPS_TO_FETCH, len(ipv4_list))
        selected = random.sample(ipv4_list, sample_size)
        return [
            {"ip": ip, "port": "", "cve": "CVE", "country": "Unknown"}
            for ip in selected
        ]
    except Exception as e:
        print(f"Fallback feed error: {e}")
        return []


def get_geolocations_batch(ips):
    if not ips:
        return []
    url = "http://ip-api.com/batch"
    geo_results = []
    for i in range(0, len(ips), 100):
        batch = ips[i : i + 100]
        try:
            response = requests.post(
                url,
                json=[{"query": ip, "fields": "status,country,countryCode,lat,lon,query"} for ip in batch],
                timeout=15,
            )
            response.raise_for_status()
            for item in response.json():
                if item.get("status") == "success":
                    geo_results.append(item)
        except Exception as e:
            print(f"Geolocation batch error: {e}")
    return geo_results


def latlon_to_svg(lat, lon):
    x = (lon + 180.0) * (SVG_WIDTH / 360.0)
    # Match Fla-shop Robinson/equirectangular-ish 2000x1280 bounds cleanly
    y = (90.0 - lat) * (SVG_HEIGHT / 180.0)
    x = max(40.0, min(SVG_WIDTH - 40.0, x))
    y = max(40.0, min(SVG_HEIGHT - 40.0, y))
    return round(x, 2), round(y, 2)


def generate_svg(data_by_continent, svg_base_content, is_fallback, updated_iso):
    if not svg_base_content:
        svg_base_content = (
            f'<svg xmlns="http://www.w3.org/2000/svg" '
            f'xmlns:xlink="http://www.w3.org/1999/xlink" '
            f'viewBox="0 0 {SVG_WIDTH} {SVG_HEIGHT}" fill="none"></svg>'
        )

    # Restyle Fla-shop map.svg inline styles & attributes to BytesEncrypt light blue/navy theme
    svg_base_content = svg_base_content.replace("rgb(0, 0, 0)", MAP_LAND_FILL)
    svg_base_content = svg_base_content.replace("rgb(0, 163, 41)", MAP_BOUNDARY_STROKE)
    svg_base_content = re.sub(
        r'<path id="outline"([^>]*)>',
        f'<path id="outline" fill="{MAP_LAND_FILL}" stroke="{MAP_LAND_STROKE}" stroke-width="1.2"\\1>',
        svg_base_content,
        count=1,
    )

    # Inject light background + subtle glow filter + CSS overrides for map paths
    defs_and_bg = f"""
    <defs>
      <filter id="be-marker-glow" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="4" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
      <linearGradient id="be-bg-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="100%" stop-color="{MAP_BG_COLOR}"/>
      </linearGradient>
    </defs>
    <style>
      #outline {{ fill: {MAP_LAND_FILL} !important; fill-rule: evenodd !important; stroke: {MAP_LAND_STROKE} !important; stroke-width: 1.2px !important; }}
      #boundaries {{ fill: none !important; stroke: {MAP_BOUNDARY_STROKE} !important; stroke-width: 1.4px !important; stroke-opacity: 0.9 !important; }}
      .be-title {{ font-family: system-ui, -apple-system, sans-serif; fill: {NAVY_TEXT}; font-weight: 800; }}
      .be-meta {{ font-family: ui-monospace, SFMono-Regular, monospace; fill: {SLATE_TEXT}; font-weight: 700; }}
    </style>
    <rect x="0" y="0" width="{SVG_WIDTH}" height="{SVG_HEIGHT}" fill="url(#be-bg-grad)"/>
    """

    svg_base_content = re.sub(
        r'(<svg[^>]*>)',
        r'\1\n' + defs_and_bg,
        svg_base_content,
        count=1,
    )

    # Remove static hub dots and bottom pill; add top-left LIVE THREAT MAP + Threat Origins
    # and top-right RECENT THREATS scrolling panel styled in BytesEncrypt light theme.
    all_threats = [item for items in data_by_continent.values() for item in items]
    countries = sorted({t.get("country", "Unknown") for t in all_threats if t.get("country") and t.get("country") != "Unknown"})

    injection_svg = ""
    continent_names = list(CONTINENT_TARGETS.keys())

    # Top-left: LIVE THREAT MAP + Last updated + single-line animated Threat Origins
    injection_svg += f"""
    <g transform="translate(40, 66)">
      <text x="0" y="0" fill="#0B4FF0" font-family="Inter, Plus Jakarta Sans, sans-serif" font-size="52" font-weight="900" letter-spacing="1.2">LIVE THREAT MAP</text>
      <text x="0" y="48" fill="#081C44" font-family="Inter, Plus Jakarta Sans, sans-serif" font-size="31" font-weight="700">Last updated: <tspan fill="#0284C7">{updated_iso[:19].replace("T", " ")} UTC</tspan></text>
      <text x="0" y="102" fill="#081C44" font-family="Inter, Plus Jakarta Sans, sans-serif" font-size="34" font-weight="800">Threat Origins:</text>
    """
    if countries:
        num_countries = len(countries)
        slot_sec = 2.4
        total_origin_dur = round(num_countries * slot_sec, 2)
        for idx, country_name in enumerate(countries):
            if num_countries == 1:
                injection_svg += (
                    f'<text x="0" y="148" fill="#DC2626" font-family="Inter, Plus Jakarta Sans, sans-serif" '
                    f'font-size="30" font-weight="800">{country_name}</text>'
                )
            else:
                t0 = idx / num_countries
                t_in = (idx + 0.15) / num_countries
                t_out = (idx + 0.85) / num_countries
                t1 = (idx + 1.0) / num_countries
                if idx == 0:
                    vals = "0;1;1;0;0"
                    kts = f"0;{t_in:.5f};{t_out:.5f};{t1:.5f};1"
                elif idx == num_countries - 1:
                    vals = "0;0;1;1;0"
                    kts = f"0;{t0:.5f};{t_in:.5f};{t_out:.5f};1"
                else:
                    vals = "0;0;1;1;0;0"
                    kts = f"0;{t0:.5f};{t_in:.5f};{t_out:.5f};{t1:.5f};1"
                injection_svg += (
                    f'<text x="0" y="148" fill="#DC2626" font-family="Inter, Plus Jakarta Sans, sans-serif" '
                    f'font-size="30" font-weight="800" opacity="0">{country_name}'
                    f'<animate attributeName="opacity" values="{vals}" keyTimes="{kts}" '
                    f'dur="{total_origin_dur}s" repeatCount="indefinite"/></text>'
                )
    injection_svg += "</g>"

    # Top-right: RECENT THREATS scrolling panel (BytesEncrypt multi-color theme)
    if all_threats:
        list_x = SVG_WIDTH - 708
        list_y = 26
        list_w = 680
        list_h = 310
        item_height = 36
        sorted_threats = sorted(all_threats, key=lambda x: x["ip"])
        num_items = len(sorted_threats)
        total_scroll_height = num_items * item_height
        animation_duration = max(12, num_items * 1.4)
        theme_row_colors = ["#0B4FF0", "#0284C7", "#4338CA", "#059669", "#D97706", "#0891B2"]

        injection_svg += f"""
        <defs>
          <clipPath id="be-recent-clip">
            <rect x="{list_x + 20}" y="{list_y + 70}" width="{list_w - 40}" height="{list_h - 84}" rx="6"/>
          </clipPath>
        </defs>
        <rect x="{list_x}" y="{list_y}" width="{list_w}" height="{list_h}" rx="16" fill="#FFFFFF" fill-opacity="0.96" stroke="#CBD5E1" stroke-width="2"/>
        <circle cx="{list_x + 30}" cy="{list_y + 35}" r="6.5" fill="#DC2626"/>
        <text x="{list_x + 48}" y="{list_y + 44}" fill="#0B4FF0" font-family="Inter, Plus Jakarta Sans, sans-serif" font-size="30" font-weight="900" letter-spacing="0.9">RECENT THREATS</text>
        <line x1="{list_x + 20}" y1="{list_y + 62}" x2="{list_x + list_w - 20}" y2="{list_y + 62}" stroke="#E2E8F0" stroke-width="1.5"/>
        <g clip-path="url(#be-recent-clip)">
          <g>
        """
        for i, t in enumerate(sorted_threats * 2):
            country = t.get("country", "Unknown")
            port = t.get("port")
            host_label = f"{t['ip']}:{port}" if port and str(port) != "N/A" else t["ip"]
            raw_cve = t.get("cve")
            cve = raw_cve if raw_cve and str(raw_cve) != "N/A" else "CVE"
            cve_color = theme_row_colors[i % len(theme_row_colors)]
            text_y = list_y + 100 + (i * item_height)
            injection_svg += (
                f'<text x="{list_x + 22}" y="{text_y}" font-family="Inter, Plus Jakarta Sans, sans-serif" font-size="23" font-weight="700">'
                f'<tspan fill="#081C44">{host_label}</tspan>'
                f'<tspan fill="#64748B"> - </tspan>'
                f'<tspan fill="{cve_color}">{cve}</tspan>'
                f'<tspan fill="#64748B"> - </tspan>'
                f'<tspan fill="#DC2626">{country}</tspan>'
                f'</text>'
            )
        injection_svg += (
            f'<animateTransform attributeName="transform" type="translate" from="0 0" to="0 -{total_scroll_height}" '
            f'dur="{animation_duration}s" repeatCount="indefinite"/>'
            f"</g></g>"
        )

    path_counter = 0
    for continent, items in data_by_continent.items():
        for item in items:
            if random.random() < 0.5:
                others = [c for c in continent_names if c != continent]
                target_continent = random.choice(others) if others else continent
            else:
                target_continent = continent

            target_lat, target_lon = CONTINENT_TARGETS[target_continent]
            target_x, target_y = latlon_to_svg(target_lat, target_lon)
            source_x, source_y = latlon_to_svg(item["lat"], item["lon"])
            color = random.choice(MARKER_COLORS)

            ctrl_x = (source_x + target_x) / 2 + (target_y - source_y) * random.uniform(0.18, 0.42)
            ctrl_y = (source_y + target_y) / 2 - (target_x - source_x) * random.uniform(0.18, 0.42)
            path_data = f"M{source_x},{source_y} Q{ctrl_x},{ctrl_y} {target_x},{target_y}"
            path_id = f"be-path-{path_counter}"

            injection_svg += (
                f'<path d="{path_data}" stroke="{color}" stroke-opacity="0.22" stroke-width="1.5" fill="none"/>'
                f'<path id="{path_id}" d="{path_data}" stroke="none" fill="none"/>'
                f'<circle cx="{source_x}" cy="{source_y}" r="11" fill="{color}" fill-opacity="0.22">'
                f'<animate attributeName="opacity" values="0.9;0.35;0.9" dur="3.2s" repeatCount="indefinite"/>'
                f'</circle>'
                f'<circle cx="{source_x}" cy="{source_y}" r="5.5" fill="{color}" stroke="#FFFFFF" stroke-width="1.6"/>'
            )

            # Cap simultaneous animated particle arcs to keep browser SVG rendering smooth at 60fps
            if path_counter < 18:
                delay = round(random.uniform(0, 3.6), 2)
                duration = round(random.uniform(3.2, 5.0), 2)
                num_particles = 2
                for p_idx in range(num_particles):
                    particle_radius = 4.8 if p_idx == 0 else 3.2
                    particle_opacity = 0.95 if p_idx == 0 else 0.55
                    particle_delay = round(delay + p_idx * 0.08, 2)
                    injection_svg += (
                        f'<circle r="{particle_radius}" fill="{color}" opacity="{particle_opacity}">'
                        f'<animateMotion dur="{duration}s" repeatCount="indefinite" begin="{particle_delay}s" calcMode="spline" keyTimes="0;1" keySplines="0.4 0 0.2 1">'
                        f'<mpath xlink:href="#{path_id}"/></animateMotion></circle>'
                    )
            path_counter += 1

    return svg_base_content.replace("</svg>", injection_svg + "\n</svg>")


def main():
    print("Starting BytesEncrypt Global Threat Map generation...")
    updated_iso = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    is_fallback = False
    threats_by_continent = get_ips_from_shodan()

    if threats_by_continent is None:
        is_fallback = True
        print("Warning: Shodan query unavailable. Using public threat feed fallback.")
        all_threats_flat = get_ips_from_fallback()
    else:
        all_threats_flat = [
            threat for threat_list in threats_by_continent.values() for threat in threat_list
        ]

    all_ips_flat = [t["ip"] for t in all_threats_flat]
    geolocated_data = get_geolocations_batch(all_ips_flat)
    print(f"Geolocated {len(geolocated_data)} hosts.")

    geo_map = {item["query"]: item for item in geolocated_data}
    final_by_continent = {name: [] for name in CONTINENT_TARGETS.keys()}

    for threat in all_threats_flat:
        geo = geo_map.get(threat["ip"])
        if not geo:
            continue
        threat.update(geo)
        continent = (
            COUNTRY_TO_CONTINENT.get(geo.get("countryCode"))
            if is_fallback
            else threat.get("continent")
        )
        if continent in final_by_continent:
            final_by_continent[continent].append(threat)

    active_regions = sum(1 for v in final_by_continent.values() if len(v) > 0)
    total_markers = sum(len(v) for v in final_by_continent.values())

    if total_markers == 0:
        print("Warning: 0 geolocated hosts returned from both primary and fallback feeds. Preserving existing SVG and metadata.")
        return

    svg_path = find_background_svg()
    svg_base_content = None
    if svg_path:
        with open(svg_path, "r", encoding="utf-8") as f:
            svg_base_content = f.read()
        if "xmlns:xlink" not in svg_base_content:
            svg_base_content = svg_base_content.replace(
                "<svg", '<svg xmlns:xlink="http://www.w3.org/1999/xlink"', 1
            )

    svg_content = generate_svg(final_by_continent, svg_base_content, is_fallback, updated_iso)

    os.makedirs(os.path.dirname(OUTPUT_SVG_FILENAME), exist_ok=True)
    with open(OUTPUT_SVG_FILENAME, "w", encoding="utf-8") as f:
        f.write(svg_content)

    meta = {
        "updatedAt": updated_iso,
        "source": "Public Threat Feed (blocklist.de)" if is_fallback else "Shodan (has_vuln:true)",
        "markerCount": total_markers,
        "regionsCovered": active_regions,
    }
    with open(OUTPUT_META_FILENAME, "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=2)

    print(f"Saved SVG to {OUTPUT_SVG_FILENAME} ({total_markers} markers across {active_regions} regions)")
    print(f"Saved metadata to {OUTPUT_META_FILENAME}")


if __name__ == "__main__":
    main()
