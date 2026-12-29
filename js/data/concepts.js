/* Building blocks: the vocabulary every design is assembled from. */
window.SD = window.SD || {};

(function () {
  const ring = `<svg viewBox="0 0 460 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Consistent hashing ring">
    <defs><pattern id="cg" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#efefef"/></pattern></defs>
    <rect width="460" height="260" fill="url(#cg)"/>
    <circle cx="150" cy="130" r="92" fill="none" stroke="#0a0a0a" stroke-width="2"/>
    <g font-family="IBM Plex Mono,monospace" font-size="10">
      <g><circle cx="150" cy="38" r="15" fill="#ff6a00" stroke="#0a0a0a" stroke-width="1.5"/><text x="150" y="42" text-anchor="middle" fill="#fff" font-weight="700">A</text></g>
      <g><circle cx="242" cy="130" r="15" fill="#5ef2c4" stroke="#0a0a0a" stroke-width="1.5"/><text x="242" y="134" text-anchor="middle" font-weight="700">B</text></g>
      <g><circle cx="150" cy="222" r="15" fill="#f6d5f0" stroke="#0a0a0a" stroke-width="1.5"/><text x="150" y="226" text-anchor="middle" font-weight="700">C</text></g>
      <g><circle cx="58" cy="130" r="15" fill="#ffe600" stroke="#0a0a0a" stroke-width="1.5"/><text x="58" y="134" text-anchor="middle" font-weight="700">D</text></g>
      <rect x="208" y="58" width="12" height="12" fill="#0a0a0a"/><text x="226" y="62" >k1</text>
      <rect x="205" y="196" width="12" height="12" fill="#0a0a0a"/><text x="222" y="214">k2</text>
      <rect x="80" y="62" width="12" height="12" fill="#0a0a0a"/><text x="60" y="58">k3</text>
      <path d="M228 76 A92 92 0 0 1 238 106" fill="none" stroke="#ff6a00" stroke-width="3" marker-end="url(#ca)"/>
      <defs><marker id="ca" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff6a00"/></marker></defs>
    </g>
    <g font-family="Inter,sans-serif" font-size="12.5">
      <text x="282" y="70" font-weight="700">Walk clockwise</text>
      <text x="282" y="88">k1 → B, k2 → C, k3 → A</text>
      <text x="282" y="122" font-weight="700">Add a node</text>
      <text x="282" y="140">only its neighbor's</text>
      <text x="282" y="156">keys move (~1/N)</text>
      <text x="282" y="190" font-weight="700">Virtual nodes</text>
      <text x="282" y="208">each server owns many</text>
      <text x="282" y="224">points → even spread</text>
    </g></svg>`;

  const cap = `<svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CAP theorem triangle">
    <defs><pattern id="pg" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#efefef"/></pattern></defs>
    <rect width="420" height="260" fill="url(#pg)"/>
    <path d="M210 30 L350 222 L70 222 Z" fill="#fff" stroke="#0a0a0a" stroke-width="2"/>
    <g font-family="IBM Plex Mono,monospace" font-size="11" font-weight="600">
      <circle cx="210" cy="30" r="22" fill="#ff6a00" stroke="#0a0a0a" stroke-width="1.5"/><text x="210" y="35" text-anchor="middle" fill="#fff" font-size="15">C</text>
      <circle cx="350" cy="222" r="22" fill="#5ef2c4" stroke="#0a0a0a" stroke-width="1.5"/><text x="350" y="227" text-anchor="middle" font-size="15">A</text>
      <circle cx="70" cy="222" r="22" fill="#ffe600" stroke="#0a0a0a" stroke-width="1.5"/><text x="70" y="227" text-anchor="middle" font-size="15">P</text>
      <text x="245" y="28">Consistency</text>
      <text x="300" y="256">Availability</text>
      <text x="18" y="256">Partition tolerance</text>
      <rect x="96" y="112" width="70" height="20" fill="#0a0a0a"/><text x="131" y="126" text-anchor="middle" fill="#fff">CP</text>
      <rect x="254" y="112" width="70" height="20" fill="#0a0a0a"/><text x="289" y="126" text-anchor="middle" fill="#fff">CA*</text>
      <rect x="175" y="196" width="70" height="20" fill="#0a0a0a"/><text x="210" y="210" text-anchor="middle" fill="#fff">AP</text>
    </g>
    <g font-family="Inter,sans-serif" font-size="11" fill="#333">
      <text x="84" y="150">Spanner, HBase</text><text x="84" y="164">Zookeeper</text>
      <text x="250" y="150">*only without</text><text x="250" y="164">a network split</text>
      <text x="168" y="186" text-anchor="start">Cassandra, Dynamo</text>
    </g></svg>`;

  const polling = `<svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Polling vs long polling vs websockets">
    <defs><pattern id="wg" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#efefef"/></pattern>
    <marker id="wa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#0a0a0a"/></marker></defs>
    <rect width="420" height="260" fill="url(#wg)"/>
    <g font-family="IBM Plex Mono,monospace" font-size="10" font-weight="600">
      <text x="20" y="30">SHORT POLL</text><text x="20" y="108">LONG POLL</text><text x="20" y="186">WEBSOCKET</text>
    </g>
    <g stroke="#0a0a0a" stroke-width="1.5" fill="none" marker-end="url(#wa)">
      <path d="M120 40 L150 60"/><path d="M155 60 L185 40"/><path d="M200 40 L230 60"/><path d="M235 60 L265 40"/><path d="M280 40 L310 60"/><path d="M315 60 L345 40"/>
      <path d="M120 118 L150 138"/><path d="M270 138 L300 118"/><path d="M305 118 L335 138"/>
      <path d="M120 196 L150 216" /><path d="M200 216 L230 196"/><path d="M260 216 L290 196"/><path d="M300 196 L330 216"/><path d="M340 216 L370 196"/>
    </g>
    <g stroke="#0a0a0a" stroke-width="2"><line x1="110" y1="40" x2="400" y2="40"/><line x1="110" y1="60" x2="400" y2="60"/>
      <line x1="110" y1="118" x2="400" y2="118"/><line x1="110" y1="138" x2="400" y2="138"/></g>
    <rect x="110" y="196" width="290" height="20" fill="#ffe600" stroke="#0a0a0a" stroke-width="1.5"/>
    <path d="M150 138 H270" stroke="#ff6a00" stroke-width="4"/>
    <g font-family="Inter,sans-serif" font-size="10.5" fill="#333">
      <text x="20" y="46">client</text><text x="20" y="64">server</text>
      <text x="20" y="124">client</text><text x="20" y="142">server</text>
      <text x="168" y="156">held open until data</text>
      <text x="20" y="232">one open, two-way pipe</text>
      <text x="200" y="80">lots of empty replies</text>
    </g></svg>`;

  const bloom = `<svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bloom filter bit array">
    <defs><pattern id="bg2" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#efefef"/></pattern>
    <marker id="ba" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#0a0a0a"/></marker></defs>
    <rect width="420" height="260" fill="url(#bg2)"/>
    ${Array.from({ length: 12 }, (_, i) => {
      const on = [1, 4, 7, 9].includes(i);
      return `<rect x="${30 + i * 30}" y="130" width="30" height="34" fill="${on ? "#ff6a00" : "#fff"}" stroke="#0a0a0a" stroke-width="1.5"/><text x="${45 + i * 30}" y="152" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="12" fill="${on ? "#fff" : "#0a0a0a"}">${on ? 1 : 0}</text>`;
    }).join("")}
    <rect x="70" y="40" width="96" height="30" fill="#5ef2c4" stroke="#0a0a0a" stroke-width="1.5"/><text x="118" y="60" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="12">"cat"</text>
    <rect x="250" y="40" width="96" height="30" fill="#f6d5f0" stroke="#0a0a0a" stroke-width="1.5"/><text x="298" y="60" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="12">"dog"?</text>
    <g stroke="#0a0a0a" stroke-width="1.4" fill="none" marker-end="url(#ba)">
      <path d="M100 70 L75 128"/><path d="M118 70 L165 128"/><path d="M136 70 L255 128"/>
      <path d="M280 70 L225 128" stroke-dasharray="5 4"/><path d="M298 70 L315 128" stroke-dasharray="5 4"/><path d="M316 70 L375 128" stroke-dasharray="5 4"/>
    </g>
    <g font-family="Inter,sans-serif" font-size="12">
      <text x="30" y="200" font-weight="700">All bits set → "probably yes"</text>
      <text x="30" y="218">Any bit 0 → "definitely not" (dog hits a 0)</text>
      <text x="30" y="240" fill="#5f5f5f">k hash functions, m bits, no deletes (use counting BF)</text>
    </g></svg>`;

  const geo = `<svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Geohash and quadtree grid">
    <rect width="420" height="260" fill="#fff"/>
    <g stroke="#0a0a0a" stroke-width="1.5" fill="none">
      <rect x="24" y="20" width="220" height="220"/>
      <line x1="134" y1="20" x2="134" y2="240"/><line x1="24" y1="130" x2="244" y2="130"/>
      <line x1="189" y1="20" x2="189" y2="130"/><line x1="134" y1="75" x2="244" y2="75"/>
      <line x1="161" y1="20" x2="161" y2="75"/><line x1="134" y1="47" x2="189" y2="47"/>
    </g>
    <rect x="134" y="20" width="27" height="27" fill="#ff6a00" stroke="#0a0a0a" stroke-width="1.5"/>
    <rect x="161" y="20" width="28" height="27" fill="#f6d5f0" stroke="#0a0a0a"/><rect x="134" y="47" width="27" height="28" fill="#f6d5f0" stroke="#0a0a0a"/><rect x="161" y="47" width="28" height="28" fill="#f6d5f0" stroke="#0a0a0a"/>
    ${[[60, 170], [90, 200], [200, 180], [70, 60], [150, 32], [170, 60], [146, 60], [215, 100], [178, 34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#0a0a0a"/>`).join("")}
    <g font-family="IBM Plex Mono,monospace" font-size="10"><text x="70" y="90">9q</text><text x="210" y="200">9r</text><text x="60" y="200">9n</text></g>
    <g font-family="Inter,sans-serif" font-size="12.5">
      <text x="262" y="40" font-weight="700">Dense area?</text><text x="262" y="58">split the cell into 4</text>
      <text x="262" y="96" font-weight="700">Geohash</text><text x="262" y="114">shared prefix = nearby</text><text x="262" y="130"><tspan font-family="IBM Plex Mono,monospace">9q8yy</tspan> ≈ 4.9 km</text>
      <text x="262" y="168" font-weight="700">Search</text><text x="262" y="186">your cell + 8 neighbors,</text><text x="262" y="202">then filter by distance</text>
    </g></svg>`;

  SD.conceptGroups = [
    { id: "traffic", name: "Traffic & Edge" },
    { id: "data", name: "Data & Storage" },
    { id: "async", name: "Async & Events" },
    { id: "reliability", name: "Reliability" },
    { id: "comms", name: "Communication" },
  ];

  SD.concepts = [
    {
      id: "load-balancing", name: "Load Balancing", group: "traffic",
      one: "Spread requests across a pool of identical servers so no single box is the bottleneck or the single point of failure.",
      how: ["L4 balancers route on IP/port (fast, dumb); L7 balancers read HTTP (route by path, header, cookie).", "Algorithms: round robin, weighted, least connections, least response time, IP/consistent hash for stickiness.", "Health checks pull dead servers out of rotation automatically.", "Run balancers as an active/passive pair (or DNS across several) so the LB isn't itself a SPOF."],
      use: ["Any stateless tier that needs more than one box", "Rolling deploys and blue/green cutovers"],
      watch: ["Sticky sessions fight even distribution: keep servers stateless and push session state to a cache", "Hot keys still overload one server under hash-based routing"],
      say: "I'll put an L7 load balancer in front of a stateless API tier so we can scale horizontally and lose a box without users noticing.",
      diagram: { nodes: [{ id: "c", t: "client", c: 0, r: 1, label: "Users" }, { id: "lb", t: "lb", c: 1, r: 1, label: "L7 LB" }, { id: "s1", t: "service", c: 2, r: 0, label: "API 1" }, { id: "s2", t: "service", c: 2, r: 1, label: "API 2" }, { id: "s3", t: "service", c: 2, r: 2, label: "API 3" }], edges: [["c", "lb"], ["lb", "s1"], ["lb", "s2"], ["lb", "s3"]] },
    },
    {
      id: "caching", name: "Caching", group: "traffic",
      one: "Keep hot data in memory close to the reader so most requests never touch the database.",
      how: ["Cache-aside (lazy): read cache → on miss read DB → write cache. The default.", "Write-through: write cache and DB together (fresh, slower writes). Write-back: write cache, flush later (fast, can lose data).", "Eviction: LRU is the default; LFU for skewed popularity; TTLs bound staleness.", "Layers: browser → CDN → app/in-process → distributed cache (Redis/Memcached) → DB buffer pool."],
      use: ["Read-heavy workloads (10:1 or more)", "Expensive computed results (feeds, rankings)", "Session and rate-limit counters"],
      watch: ["Invalidation is the hard part: prefer short TTLs + delete-on-write", "Thundering herd on a hot key expiring: use request coalescing or jittered TTLs", "Cache becomes a hidden dependency: plan for it being cold"],
      say: "Reads outnumber writes ~100:1, so I'll use cache-aside with Redis and an LRU policy; 20% of URLs drive 80% of traffic, so a modest cache gets a high hit rate.",
      diagram: { nodes: [{ id: "a", t: "service", c: 0, r: 0.5, label: "App" }, { id: "c", t: "cache", c: 1, r: 0, label: "Redis" }, { id: "d", t: "db", c: 1, r: 1.2, label: "Primary DB" }], edges: [["a", "c", "1 read", { via: "h" }], ["a", "d", "2 miss → DB", { via: "h" }], ["d", "c", "3 fill", { via: "v", dash: true }]] },
    },
    {
      id: "cdn", name: "CDN", group: "traffic",
      one: "A global network of edge caches that serves static and media bytes from a location near the user.",
      how: ["Pull CDN: edge fetches from origin on first miss, then caches (easy). Push CDN: you upload ahead of time (good for big, predictable files).", "Cache keys + TTLs + versioned file names (app.3f2a.js) make invalidation painless.", "Edges can also terminate TLS, absorb DDoS, and run small compute."],
      use: ["Images, video segments, JS/CSS, downloads", "Anything read far more often than it changes"],
      watch: ["Purges are slow and global: version your assets instead", "Personalized responses shouldn't be edge-cached without care"],
      say: "Video segments and thumbnails go to object storage fronted by a CDN, so the origin only sees cache misses.",
      diagram: { nodes: [{ id: "u", t: "client", c: 0, r: 0.5, label: "User (Tokyo)" }, { id: "e", t: "cdn", c: 1, r: 0.5, label: "Edge POP" }, { id: "o", t: "storage", c: 2, r: 0.5, label: "Origin (S3)" }], edges: [["u", "e", "hit ~20ms"], ["e", "o", "miss only", { dash: true }]] },
    },
    {
      id: "rate-limiting", name: "Rate Limiting", group: "traffic",
      one: "Cap how many requests a client may make per window, to protect the system from abuse and overload.",
      how: ["Token bucket: tokens refill at rate r up to burst b; each request spends one. Allows bursts. Most common.", "Leaky bucket: fixed outflow rate, smooths bursts into a queue.", "Fixed window counter (cheap, edge spikes) vs sliding log (exact, memory heavy) vs sliding window counter (good compromise).", "Shared counters in Redis with atomic INCR + EXPIRE or a Lua script."],
      use: ["Public APIs, login endpoints, expensive operations", "Per user, per IP, per API key, per tenant"],
      watch: ["Return 429 with Retry-After and rate-limit headers", "Decide fail-open vs fail-closed if the limiter's store is down"],
      say: "A token bucket per API key, stored in Redis at the gateway, lets clients burst briefly but caps sustained load.",
      diagram: { nodes: [{ id: "c", t: "client", c: 0, r: 0.5, label: "Client" }, { id: "g", t: "gateway", c: 1, r: 0.5, label: "Rate limiter" }, { id: "r", t: "cache", c: 1, r: 1.6, label: "Redis counters" }, { id: "s", t: "service", c: 2, r: 0.5, label: "API" }], edges: [["c", "g"], ["g", "r", "INCR", { bi: true }], ["g", "s", "allowed"]] },
    },
    {
      id: "proxies", name: "Proxies & API Gateway", group: "traffic",
      one: "A middle layer that sits in front of servers (reverse proxy) or clients (forward proxy) to route, secure, and shape traffic.",
      how: ["Reverse proxy (Nginx, Envoy): TLS termination, compression, caching, routing to backends.", "API gateway: one front door for many microservices: auth, rate limiting, request aggregation, versioning.", "Service mesh sidecars handle retries, mTLS, and telemetry between services."],
      use: ["Microservice fronts", "Centralizing cross-cutting concerns (auth, quotas, logging)"],
      watch: ["Gateways can become a bottleneck and a deploy choke point", "Extra hop adds latency: keep logic thin"],
      say: "Mobile and web hit one API gateway that authenticates, rate limits, and fans out to internal services.",
      diagram: { nodes: [{ id: "c", t: "client", c: 0, r: 1, label: "Apps" }, { id: "g", t: "gateway", c: 1, r: 1, label: "Gateway" }, { id: "a", t: "service", c: 2, r: 0, label: "Users" }, { id: "b", t: "service", c: 2, r: 1, label: "Orders" }, { id: "d", t: "service", c: 2, r: 2, label: "Search" }], edges: [["c", "g", "auth"], ["g", "a"], ["g", "b"], ["g", "d"]] },
    },
    {
      id: "sharding", name: "Sharding (Partitioning)", group: "data",
      one: "Split one big dataset across many databases so each holds a slice and handles a slice of the load.",
      how: ["Range-based (by date, by A–M): easy range scans, risk of hot ranges.", "Hash-based (hash(key) mod N): even spread, painful resharding unless you use consistent hashing.", "Directory-based: a lookup service maps key → shard (flexible, extra hop).", "Pick the shard key from the dominant query: user_id for user-centric apps."],
      use: ["Data or write volume beyond one machine", "Isolating tenants"],
      watch: ["Cross-shard joins and transactions get hard: denormalize or do them in the app", "Celebrity / hot keys: split them further or cache aggressively", "Resharding is an operation, plan it early"],
      say: "I'll shard tweets by user_id with consistent hashing; the timeline query is per user, so most reads hit one shard.",
      diagram: { nodes: [{ id: "a", t: "service", c: 0, r: 1, label: "App" }, { id: "r", t: "service", c: 1, r: 1, label: "Shard router", tag: "hash(user_id)" }, { id: "d1", t: "db", c: 2, r: 0, label: "Shard 1" }, { id: "d2", t: "db", c: 2, r: 1, label: "Shard 2" }, { id: "d3", t: "db", c: 2, r: 2, label: "Shard 3" }], edges: [["a", "r"], ["r", "d1", "A–H"], ["r", "d2", "I–P"], ["r", "d3", "Q–Z"]] },
    },
    {
      id: "replication", name: "Replication", group: "data",
      one: "Keep copies of the same data on several machines for durability, availability, and read scale.",
      how: ["Leader–follower: writes to the leader, reads from followers. Async replication means replica lag.", "Multi-leader: writes in several regions; needs conflict resolution.", "Leaderless (Dynamo-style): write to W of N nodes, read from R; R + W > N gives overlap.", "Failover promotes a follower when the leader dies."],
      use: ["Read-heavy apps (read replicas)", "Surviving a node or region loss"],
      watch: ["Read-your-own-writes: route a user's reads to the leader right after they write", "Split brain during failover: use consensus/fencing"],
      say: "One primary for writes, two async read replicas; a user's own profile reads hit the primary for a few seconds after they edit it.",
      diagram: { nodes: [{ id: "a", t: "service", c: 0, r: 1, label: "App" }, { id: "p", t: "db", c: 1, r: 0.3, label: "Leader" }, { id: "f1", t: "db", c: 2, r: 0.3, label: "Follower" }, { id: "f2", t: "db", c: 2, r: 1.6, label: "Follower" }], edges: [["a", "p", "writes", { via: "h" }], ["p", "f1", "replicate", { dash: true }], ["p", "f2", "", { dash: true, via: "h" }], ["a", "f2", "reads", { via: "h", dy: 0 }]] },
    },
    {
      id: "indexing", name: "Database Indexes", group: "data",
      one: "An extra sorted structure that lets the database find rows without scanning the table.",
      how: ["B-tree indexes: default for range and equality lookups (Postgres, MySQL).", "LSM trees (Cassandra, RocksDB): fast writes, compaction in the background.", "Composite index order matters: (user_id, created_at) serves 'user's latest posts'.", "Covering index includes every column the query needs, no table lookup."],
      use: ["Columns in WHERE, JOIN, ORDER BY of hot queries"],
      watch: ["Every index slows writes and costs storage", "Low-cardinality columns rarely benefit"],
      say: "Index (user_id, created_at DESC) so 'latest 20 posts for a user' is a single index range scan.",
      diagram: { nodes: [{ id: "q", t: "note", c: 0, r: 0.5, label: "WHERE user_id = 42\nORDER BY created_at\nLIMIT 20", h: 64 }, { id: "i", t: "index", c: 1, r: 0.5, label: "B-tree", tag: "(user_id, created_at)" }, { id: "t", t: "db", c: 2, r: 0.5, label: "posts table" }], edges: [["q", "i", "seek"], ["i", "t", "20 row ids"]] },
    },
    {
      id: "consistent-hashing", name: "Consistent Hashing", group: "data",
      one: "Map keys and servers onto the same ring so adding or removing a server only moves a small slice of keys.",
      how: ["Hash servers to points on a ring; a key belongs to the first server clockwise from its hash.", "Adding a server steals keys only from its neighbor: ~K/N keys move instead of nearly all.", "Virtual nodes (many points per server) smooth out uneven load and let bigger boxes own more."],
      use: ["Distributed caches, sharded KV stores (Dynamo, Cassandra)", "Sticky load balancing"],
      watch: ["Hot keys are still hot: consistent hashing balances keys, not traffic"],
      say: "Cache nodes sit on a consistent hash ring with virtual nodes, so scaling the cluster doesn't flush the whole cache.",
      svg: ring,
    },
    {
      id: "cap", name: "CAP & Consistency", group: "data",
      one: "When the network splits, a distributed system must choose: refuse some requests (consistency) or answer with possibly stale data (availability).",
      how: ["Partitions happen, so the real choice is CP vs AP.", "PACELC adds: Else (no partition), trade Latency vs Consistency.", "Consistency spectrum: strong (linearizable) → read-your-writes → monotonic reads → eventual.", "Quorums (R + W > N) tune the dial per request in leaderless stores."],
      use: ["CP: payments, inventory, seat booking, locks", "AP: feeds, likes counts, presence, product catalogs"],
      watch: ["Don't claim 'CA' for a distributed system", "You can mix: strong for money, eventual for counts"],
      say: "Booking a seat must be strongly consistent, so that path is CP; the event listing page can be eventually consistent and cached.",
      svg: cap,
    },
    {
      id: "blob-storage", name: "Object (Blob) Storage", group: "data",
      one: "Cheap, durable, effectively infinite storage for big immutable files, addressed by key (S3, GCS).",
      how: ["Store the bytes in object storage, store metadata (owner, key, size) in a database.", "Pre-signed URLs let clients upload/download directly, bypassing your servers.", "Multipart / chunked uploads for big files; resumable on failure.", "Lifecycle rules move cold data to cheaper tiers."],
      use: ["Photos, video, file sync, backups, logs, ML datasets"],
      watch: ["Not a database: no queries, eventual listing in some systems", "Egress cost is the surprise bill: front with a CDN"],
      say: "Clients get a pre-signed URL and upload straight to S3; our API only records metadata once the upload completes.",
      diagram: { nodes: [{ id: "c", t: "client", c: 0, r: 0.5, label: "Client" }, { id: "a", t: "service", c: 1, r: 0, label: "Upload API" }, { id: "s", t: "storage", c: 2, r: 1.1, label: "S3 bucket" }, { id: "m", t: "db", c: 2, r: 0, label: "Metadata" }], edges: [["c", "a", "1 get URL", { via: "h" }], ["a", "m", "", {}], ["c", "s", "2 PUT bytes", { via: "h" }]] },
    },
    {
      id: "inverted-index", name: "Inverted Index & Search", group: "data",
      one: "Map every word to the list of documents containing it, so text search is a lookup, not a scan.",
      how: ["Tokenize → normalize (lowercase, stem) → word → posting list of doc ids (+ positions).", "Query = intersect posting lists, then rank (TF-IDF, BM25, recency, popularity).", "Shard by document (each shard has a mini-index, scatter-gather queries) or by term.", "Elasticsearch / OpenSearch wrap this up; feed it from the DB via CDC or a queue."],
      use: ["Full-text search, log search, product search"],
      watch: ["Index lag means new docs appear after seconds", "Scatter-gather tail latency grows with shard count"],
      say: "Tweets stream through Kafka into an inverted index sharded by tweet id; queries fan out to all shards and merge the top results.",
      diagram: { nodes: [{ id: "d", t: "db", c: 0, r: 0.5, label: "Source DB" }, { id: "q", t: "queue", c: 1, r: 0.5, label: "CDC stream" }, { id: "i", t: "index", c: 2, r: 0.5, label: "Search index", tag: "word → [doc ids]" }], edges: [["d", "q", "changes", { dash: true }], ["q", "i", "index", { dash: true }]] },
    },
    {
      id: "geo-index", name: "Geospatial Indexing", group: "data",
      one: "Turn 2-D location into something an index can search quickly: geohash strings, quadtrees, or S2/H3 cells.",
      how: ["Geohash: interleave lat/long bits into a base32 string; shared prefix ≈ nearby. Store as an indexed column.", "Quadtree: recursively split dense regions into 4; great when density varies wildly (city vs ocean).", "Search your cell plus its 8 neighbors, then filter by real distance.", "Uber's H3 uses hexagons: neighbors are equidistant."],
      use: ["Nearby search (Yelp), driver matching (Uber), geofencing"],
      watch: ["Cell edges: always include neighbors", "Moving objects (drivers) need an in-memory index updated every few seconds"],
      say: "Businesses rarely move, so a geohash column with a B-tree index is enough; live driver locations live in an in-memory grid instead.",
      svg: geo,
    },
    {
      id: "message-queues", name: "Message Queues & Logs", group: "async",
      one: "A buffer between producers and consumers so work can be done later, in parallel, and survive spikes.",
      how: ["Queue (SQS, RabbitMQ): each message goes to one consumer; deleted on ack.", "Log (Kafka, Kinesis): append-only, partitioned, retained; many consumer groups replay at their own pace.", "Delivery: at-most-once, at-least-once (default: make consumers idempotent), effectively-once.", "Dead-letter queue for messages that keep failing."],
      use: ["Slow work off the request path (transcoding, emails, fan-out)", "Absorbing traffic bursts", "Event-driven integration between services"],
      watch: ["Ordering is only per partition: pick the partition key deliberately", "Monitor consumer lag: it's your backlog"],
      say: "Uploads drop a job on a queue; a worker pool transcodes at its own pace, so spikes add latency instead of errors.",
      diagram: { nodes: [{ id: "p", t: "service", c: 0, r: 0.5, label: "Producer" }, { id: "q", t: "queue", c: 1, r: 0.5, label: "Kafka topic" }, { id: "w", t: "worker", c: 2, r: 0.5, label: "Consumers", n: 3 }], edges: [["p", "q", "publish"], ["q", "w", "pull", { dash: true }]] },
    },
    {
      id: "pub-sub", name: "Pub/Sub & Fan-out", group: "async",
      one: "Publishers emit events to a topic; every subscriber gets a copy, and nobody needs to know who else is listening.",
      how: ["Decouples services: the order service emits OrderPlaced; email, analytics, and inventory each subscribe.", "Fan-out on write: push to every follower's inbox at write time. Fan-out on read: pull and merge at read time.", "Real-time pub/sub (Redis, WebSocket hubs) for chat and presence."],
      use: ["Event-driven microservices", "Notifications and feed fan-out"],
      watch: ["Event schemas become contracts: version them", "Debugging flows across subscribers needs tracing"],
      say: "Posting emits one event; the fan-out workers, search indexer, and notification service subscribe independently.",
      diagram: { nodes: [{ id: "p", t: "service", c: 0, r: 1, label: "Post service" }, { id: "t", t: "queue", c: 1, r: 1, label: "post.created" }, { id: "a", t: "worker", c: 2, r: 0, label: "Feed fan-out" }, { id: "b", t: "worker", c: 2, r: 1, label: "Search indexer" }, { id: "c", t: "worker", c: 2, r: 2, label: "Notifier" }], edges: [["p", "t"], ["t", "a", "", { dash: true }], ["t", "b", "", { dash: true }], ["t", "c", "", { dash: true }]] },
    },
    {
      id: "idempotency", name: "Idempotency", group: "reliability",
      one: "Doing the same request twice has the same effect as doing it once, which makes retries safe.",
      how: ["Client sends an Idempotency-Key header; server stores key → result and replays it on retry.", "Natural keys: 'set balance to X' is idempotent, 'add X' is not.", "Consumers dedupe by message id when the queue is at-least-once."],
      use: ["Payments, orders, transfers", "Any POST a flaky mobile network might retry"],
      watch: ["Store the key in the same transaction as the side effect", "Expire keys after a sensible window"],
      say: "POST /payments requires an idempotency key, so a timeout-and-retry can never charge the card twice.",
      diagram: { nodes: [{ id: "c", t: "client", c: 0, r: 0.5, label: "Client" }, { id: "a", t: "service", c: 1, r: 0.5, label: "Payments API" }, { id: "k", t: "db", c: 2, r: 0, label: "Idempotency keys" }, { id: "p", t: "external", c: 2, r: 1.2, label: "Card network" }], edges: [["c", "a", "key=abc", { bi: false }], ["a", "k", "seen?", { via: "h" }], ["a", "p", "charge once", { via: "h" }]] },
    },
    {
      id: "circuit-breaker", name: "Circuit Breakers & Retries", group: "reliability",
      one: "Stop calling a failing dependency for a while instead of piling on, and retry transient errors politely.",
      how: ["Closed → (errors over threshold) → Open (fail fast) → after cooldown Half-open (probe) → Closed.", "Retries: exponential backoff + jitter, and a retry budget.", "Timeouts on every network call; bulkheads isolate thread pools per dependency.", "Graceful degradation: serve cached or partial results."],
      use: ["Any synchronous call to another service or third party"],
      watch: ["Retries without backoff turn a blip into an outage (retry storms)", "Only retry idempotent operations"],
      say: "Calls to the recommendation service have a 200ms timeout and a circuit breaker; if it's down we show trending items instead.",
      diagram: { nodes: [{ id: "c", t: "service", c: 0, r: 0.5, label: "Closed", tag: "STATE", fill: "#5ef2c4" }, { id: "o", t: "service", c: 1, r: 0.5, label: "Open", tag: "STATE", fill: "#ff6a00", text: "#fff" }, { id: "h", t: "service", c: 2, r: 0.5, label: "Half-open", tag: "STATE", fill: "#ffe600" }], edges: [["c", "o", "errors > 50%"], ["o", "h", "cooldown"], ["h", "c", "probe ok", { via: "v", dy: 0 }]] },
    },
    {
      id: "consensus", name: "Heartbeats, Leaders & Quorum", group: "reliability",
      one: "How a cluster agrees on who's alive, who's in charge, and what's committed.",
      how: ["Heartbeats: nodes ping each other or a coordinator; missed beats → presumed dead.", "Leader election via Raft/Paxos or a coordination service (ZooKeeper, etcd).", "Quorum: a majority (N/2 + 1) must agree, so two halves of a split can't both win.", "Gossip protocols spread membership info without a central node (Cassandra)."],
      use: ["Single-writer guarantees, distributed locks, cluster membership, config"],
      watch: ["Odd cluster sizes (3, 5): 4 nodes tolerate no more failures than 3", "Fencing tokens prevent a paused old leader from writing"],
      say: "The scheduler uses etcd leader election so exactly one instance assigns jobs; the others are hot standbys.",
      diagram: { nodes: [{ id: "l", t: "service", c: 1, r: 0, label: "Leader", fill: "#ff6a00", text: "#fff", tag: "NODE" }, { id: "a", t: "service", c: 0, r: 1.2, label: "Follower", tag: "NODE" }, { id: "b", t: "service", c: 2, r: 1.2, label: "Follower", tag: "NODE" }], edges: [["l", "a", "heartbeat", { dash: true }], ["l", "b", "heartbeat", { dash: true }]] },
    },
    {
      id: "bloom-filters", name: "Bloom Filters", group: "reliability",
      one: "A tiny bit array that answers 'have I seen this?' with 'definitely not' or 'probably yes'.",
      how: ["Add: hash the item with k functions, set those k bits.", "Check: if any bit is 0, it's definitely new. All 1s → probably seen (false positives possible).", "Size it from expected items and acceptable false-positive rate (~1% needs ~10 bits/item)."],
      use: ["Crawler 'already visited this URL?'", "Skipping disk reads for missing keys (LSM trees)", "Username availability pre-check"],
      watch: ["No deletes in the basic form", "Never use it where a false positive is harmful without a real check behind it"],
      say: "The crawler checks a Bloom filter before the URL store, so billions of 'seen it' checks stay in memory.",
      svg: bloom,
    },
    {
      id: "realtime", name: "Polling, Long Polling, WebSockets, SSE", group: "comms",
      one: "Ways for a server to get fresh data to a client: ask repeatedly, ask and wait, or hold a pipe open.",
      how: ["Short polling: client asks every N seconds. Simple, wasteful, laggy.", "Long polling: server holds the request until there's data or a timeout, then the client re-asks.", "Server-Sent Events: one-way server → client stream over HTTP. Great for feeds, tickers, LLM tokens.", "WebSockets: full-duplex persistent connection. Chat, multiplayer, collaborative editing."],
      use: ["WebSockets for two-way chatty traffic", "SSE for one-way updates", "Polling when updates are rare or clients are simple"],
      watch: ["Persistent connections are stateful: you need a connection registry to route messages to the right gateway box", "Load balancers need sticky/upgrade support"],
      say: "Chat clients hold a WebSocket to a gateway; a presence registry in Redis maps user → gateway server so we can route messages.",
      svg: polling,
    },
    {
      id: "microservices", name: "Monolith vs Microservices", group: "comms",
      one: "One deployable app, or many small services that each own a capability and its data.",
      how: ["Monolith: simple deploys, easy refactors and transactions, scales as one unit.", "Microservices: independent deploys and scaling, team autonomy, polyglot. Costs: network calls, distributed data, ops overhead.", "Communicate via REST/gRPC (sync) and events (async). Each service owns its database."],
      use: ["Start with a modular monolith; split out pieces with different scaling or team needs"],
      watch: ["Distributed monolith: services that must deploy together", "Cross-service transactions need sagas, not 2PC"],
      say: "For an interview I'll draw separate services for upload, feed, and search because they scale very differently, but I'd start a real product as a modular monolith.",
      diagram: { nodes: [{ id: "m", t: "service", c: 0, r: 0.5, label: "Monolith", h: 110, w: 150 }, { id: "a", t: "service", c: 1.3, r: 0, label: "Users" }, { id: "b", t: "service", c: 2.3, r: 0, label: "Orders" }, { id: "da", t: "db", c: 1.3, r: 1.1, label: "users db" }, { id: "db", t: "db", c: 2.3, r: 1.1, label: "orders db" }], edges: [["a", "da"], ["b", "db"], ["a", "b", "gRPC", { bi: true }]] },
    },
  ];
})();
