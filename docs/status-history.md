# Status history (site)

Older STATUS.md detail, newest first.

### Dec 8, moved from STATUS.md on Dec 9

#### Domain (checked Dec 8 afternoon, public DNS)
- Nameservers for both domains are Squarespace. Cloudflare is not in front of either.
- Apex A/AAAA are GitHub Pages' 4 + 4 addresses; www is a CNAME to rcummins1025-lab.github.io.
- Service: https apex 200, www 301 to apex, tnrgrowthagency.com 301 to apex. No loop.
- Service saw http://servicemomentumsystems.com return 500 with "server: Pingora".
  Pingora is Cloudflare's proxy, and this domain doesn't use Cloudflare, so that 500
  most likely came from the tester's own network path. Unverified: this sandbox can't
  send plain http. Expected answer: 301 to https from "server: GitHub.com".
- If a clean retest still shows 500, the one setting to look at is GitHub repo
  Settings > Pages > "Enforce HTTPS" (should be ticked). No DNS change needed.


