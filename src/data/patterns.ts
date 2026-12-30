/* Recurring patterns (the shapes that show up across many problems) and the toolbox of key technologies. */
import type { Pattern, Tool } from '../types';

export const patterns: Pattern[] = [
  {
    id: "realtime-updates", name: "Pushing Real-time Updates",
    when: "Users need to see changes made by someone else without refreshing: chat, live comments, prices, collaborative docs.",
    ladder: [["Polling", "Start here if updates can be seconds late. Dead simple, stateless."], ["SSE", "Server → client stream over HTTP. Most 'live' feeds only need this."], ["WebSockets", "Two-way, chatty traffic. Needs connection-aware routing."], ["Pub/sub behind the servers", "Redis/Kafka channels so the server holding a user's connection hears about their events."]],
    tip: "Two hops: how the update reaches the right server (pub/sub, consistent hashing of users to servers), and how it reaches the client (poll/SSE/WS).",
    seen: ["chat", "live-comments", "google-docs", "auction"],
    diagram: { nodes: [{ id: "w", t: "service", c: 0, r: 0.5, label: "Writer" }, { id: "ps", t: "queue", c: 1, r: 0.5, label: "Pub/Sub" }, { id: "s", t: "service", c: 2, r: 0.5, label: "Conn servers", n: 2, tag: "SSE / WS" }, { id: "c", t: "client", c: 3, r: 0.5, label: "Clients", n: 3 }], edges: [["w", "ps", "", { step: 1 }], ["ps", "s", "", { step: 2, dash: true }], ["s", "c", "", { step: 3 }]] },
  },
  {
    id: "long-running", name: "Managing Long-running Tasks",
    when: "Work takes longer than a request should: video transcoding, report generation, sending a million emails, running code.",
    ladder: [["Accept fast", "Validate, store a job row, return 202 + job id."], ["Queue it", "Put the job on a durable queue (SQS, Kafka, Redis streams)."], ["Workers", "Autoscaled pool pulls jobs, heartbeats, retries with backoff, DLQ after N failures."], ["Report back", "Status endpoint to poll, or a webhook / push when done."]],
    tip: "Separating the web tier from workers means each scales on its own metric: request rate vs queue depth.",
    seen: ["youtube", "code-judge", "notifications", "job-scheduler"],
    diagram: { nodes: [{ id: "c", t: "client", c: 0, r: 0.5, label: "Client" }, { id: "a", t: "service", c: 1, r: 0.5, label: "API", sub: "202 + job id" }, { id: "q", t: "queue", c: 2, r: 0.5, label: "Job queue" }, { id: "w", t: "worker", c: 3, r: 0.5, label: "Workers", n: 3 }, { id: "d", t: "db", c: 2, r: 1.6, label: "Job status" }], edges: [["c", "a", "", { step: 1 }], ["a", "q", "", { step: 2 }], ["q", "w", "", { dash: true }], ["w", "d", "", { step: 3, via: "v" }], ["a", "d", "", { via: "v", dash: true }]] },
  },
  {
    id: "contention", name: "Dealing with Contention",
    when: "Many people want the same scarce thing at once: the last seat, the last sneaker, the same bank balance, the top bid.",
    ladder: [["DB transaction + row lock", "SELECT … FOR UPDATE inside one database. Simplest correct answer."], ["Optimistic concurrency", "Version column; UPDATE … WHERE version = n; retry on conflict. Great when conflicts are rare."], ["Reservations with TTL", "Hold the item briefly (status + expiry, or Redis SET NX EX) while the user pays."], ["Distributed locks / single writer", "Redis or ZooKeeper locks, or route all writes for a key to one partition so they're serialized."]],
    tip: "Keep contended data in one place if you can. Cross-shard atomicity (2PC, sagas) is a last resort.",
    seen: ["ticketmaster", "flash-sale", "auction", "uber", "payments"],
    diagram: { nodes: [{ id: "a", t: "client", c: 0, r: 0, label: "Buyer A" }, { id: "b", t: "client", c: 0, r: 1.2, label: "Buyer B" }, { id: "s", t: "service", c: 1, r: 0.6, label: "Booking" }, { id: "l", t: "cache", c: 2, r: 0, label: "Lock seat 12A", tag: "SET NX EX 600" }, { id: "d", t: "db", c: 2, r: 1.2, label: "Tickets", sub: "WHERE status='held'" }], edges: [["a", "s", "wins", { via: "h" }], ["b", "s", "409", { via: "h" }], ["s", "l", "", { step: 1, via: "h" }], ["s", "d", "", { step: 2, via: "h" }]] },
  },
  {
    id: "scaling-reads", name: "Scaling Reads",
    when: "Reads dwarf writes (most consumer apps are 10:1 to 1000:1).",
    ladder: [["Index and tune queries", "Often a missing index is the whole problem."], ["Read replicas", "Spread reads; mind replication lag."], ["Cache", "Redis for hot objects, cache-aside with TTLs; in-process for the hottest."], ["CDN / edge", "Static and media out of your datacenter entirely."], ["Denormalize / precompute", "Materialize the shape the read wants (timelines, counters)."]],
    tip: "Say the read:write ratio out loud early. It justifies the cache before you draw it.",
    seen: ["url-shortener", "twitter", "instagram", "yelp", "typeahead"],
    diagram: { nodes: [{ id: "c", t: "client", c: 0, r: 1, label: "Readers" }, { id: "cdn", t: "cdn", c: 1, r: 0, label: "CDN" }, { id: "a", t: "service", c: 1, r: 1, label: "App" }, { id: "k", t: "cache", c: 2, r: 0, label: "Redis" }, { id: "r", t: "db", c: 2, r: 1, label: "Replicas", n: 2 }, { id: "p", t: "db", c: 3, r: 1, label: "Primary" }], edges: [["c", "cdn", "static"], ["c", "a"], ["a", "k", "1st"], ["a", "r", "2nd"], ["p", "r", "replicate", { dash: true }]] },
  },
  {
    id: "scaling-writes", name: "Scaling Writes",
    when: "One primary can't keep up: metrics, location pings, clicks, chat messages, likes.",
    ladder: [["Pick a write-friendly store", "LSM-based stores (Cassandra, DynamoDB) eat writes."], ["Shard / partition", "Choose a key that spreads load and matches reads."], ["Queue and batch", "Buffer in Kafka, write in batches; aggregate before storing (count per minute, not every click)."], ["Shed load", "Drop or sample low-value writes under pressure (location pings, view counts)."]],
    tip: "Hot partitions are the usual failure: salt hot keys (key#0…N) and merge on read.",
    seen: ["metrics", "uber", "ad-click-aggregator", "top-k", "chat"],
    diagram: { nodes: [{ id: "p", t: "client", c: 0, r: 1, label: "Writers", n: 3 }, { id: "q", t: "queue", c: 1, r: 1, label: "Kafka", tag: "BUFFER" }, { id: "w", t: "worker", c: 2, r: 1, label: "Batchers" }, { id: "s1", t: "db", c: 3, r: 0, label: "Shard 1" }, { id: "s2", t: "db", c: 3, r: 1, label: "Shard 2" }, { id: "s3", t: "db", c: 3, r: 2, label: "Shard 3" }], edges: [["p", "q"], ["q", "w", "", { dash: true }], ["w", "s1"], ["w", "s2"], ["w", "s3"]] },
  },
  {
    id: "large-blobs", name: "Handling Large Blobs",
    when: "Users upload or download big files: photos, video, documents, backups.",
    ladder: [["Never proxy bytes through app servers", "They tie up threads and bandwidth."], ["Pre-signed upload URLs", "Client uploads straight to object storage; multipart / resumable for big files."], ["Event on completion", "Storage notification (S3 event) triggers processing and marks metadata ready."], ["CDN for downloads", "Signed CDN URLs for private content."]],
    tip: "Metadata in the database, bytes in object storage: say both, and how they stay in sync (status column + completion event).",
    seen: ["dropbox", "instagram", "youtube", "pastebin"],
    diagram: { nodes: [{ id: "c", t: "client", c: 0, r: 0.5, label: "Client" }, { id: "a", t: "service", c: 1, r: 0, label: "API" }, { id: "s", t: "storage", c: 1, r: 1.3, label: "S3" }, { id: "m", t: "db", c: 2, r: 0, label: "Metadata" }, { id: "e", t: "worker", c: 2, r: 1.3, label: "On-upload worker" }, { id: "cdn", t: "cdn", c: 3, r: 1.3, label: "CDN" }], edges: [["c", "a", "", { step: 1, via: "h" }], ["a", "m"], ["c", "s", "", { step: 2, via: "h" }], ["s", "e", "event", { dash: true }], ["e", "m", "ready", { step: 3 }], ["s", "cdn", "", { via: "h", dy: 40, dash: true }]] },
  },
  {
    id: "multi-step", name: "Multi-step Processes",
    when: "A business flow spans services and time, and must survive crashes halfway: checkout, ride lifecycle, onboarding, payouts.",
    ladder: [["State machine in a DB", "A status column and careful transitions; fine for simple flows."], ["Event choreography", "Each service reacts to events and emits the next. Loose, but hard to see end to end."], ["Orchestration / workflow engine", "Temporal, AWS Step Functions, Airflow: durable steps, retries, timers, compensation."], ["Sagas", "Each step has an undo; on failure run compensations instead of a distributed transaction."]],
    tip: "Make every step idempotent. The engine will retry it.",
    seen: ["payments", "uber", "ticketmaster", "job-scheduler"],
    diagram: { nodes: [{ id: "o", t: "service", c: 0, r: 1, label: "Orchestrator", tag: "TEMPORAL" }, { id: "a", t: "service", c: 1, r: 0, label: "Reserve stock" }, { id: "b", t: "service", c: 1, r: 1, label: "Charge card" }, { id: "c", t: "service", c: 1, r: 2, label: "Ship order" }, { id: "u", t: "note", c: 2, r: 1, label: "fail? run undo:\nrelease stock,\nrefund card", h: 62 }], edges: [["o", "a", "", { step: 1 }], ["o", "b", "", { step: 2 }], ["o", "c", "", { step: 3 }]] },
  },
  {
    id: "proximity", name: "Proximity-based Services",
    when: "Find things near a point: restaurants, drivers, friends, deliveries.",
    ladder: [["Off-the-shelf geo index", "PostGIS, Redis GEO, Elasticsearch geo_point: mention first."], ["Geohash", "Prefix of an indexed string = area. Query the cell + neighbors."], ["Quadtree", "Adapts to density; built in memory."], ["Hex grids (H3)", "Even neighbor distances; nice for supply/demand heatmaps."]],
    tip: "Static places → durable index. Moving things → in-memory, overwritten every few seconds.",
    seen: ["yelp", "uber"],
    diagram: { nodes: [{ id: "c", t: "client", c: 0, r: 0.5, label: "lat, lng, r" }, { id: "s", t: "service", c: 1, r: 0.5, label: "Search" }, { id: "g", t: "index", c: 2, r: 0, label: "Geo index" }, { id: "f", t: "note", c: 2, r: 1.3, label: "filter by distance,\nrank, top 20", h: 48 }], edges: [["c", "s"], ["s", "g", "cell + 8", { via: "h" }]] },
  },
];

export const toolbox: Tool[] = [
  { area: "Core database", pick: "Postgres or DynamoDB", why: "Know one relational and one NoSQL store well enough to defend: transactions, indexes, partition keys, limits.", alts: "MySQL, Cassandra, MongoDB, Spanner", concept: "sharding" },
  { area: "Cache", pick: "Redis", why: "Cache, counters, sorted sets (leaderboards), pub/sub, geo, rate limits, locks with SET NX + TTL.", alts: "Memcached", concept: "caching" },
  { area: "Blob storage", pick: "S3", why: "Pre-signed URLs, multipart upload, lifecycle tiers, event notifications.", alts: "GCS, Azure Blob", concept: "blob-storage" },
  { area: "CDN", pick: "CloudFront / Cloudflare", why: "Serve media and static assets from the edge; signed URLs for private content.", alts: "Akamai, Fastly", concept: "cdn" },
  { area: "Search", pick: "Elasticsearch", why: "Inverted index, full-text, facets, geo queries. Fed from the DB via CDC.", alts: "OpenSearch, Postgres GIN, Redis Search", concept: "inverted-index" },
  { area: "Queue / log", pick: "Kafka", why: "Partitioned, replicated log: buffering, fan-out to many consumers, replay.", alts: "SQS (simple queue + DLQ), RabbitMQ, Kinesis", concept: "message-queues" },
  { area: "Stream processing", pick: "Flink", why: "Windowed aggregations, dedupe, joins over streams with exactly-once state.", alts: "Spark Streaming, Kafka Streams", concept: "message-queues" },
  { area: "API gateway", pick: "Managed gateway or Nginx/Envoy", why: "Auth, rate limiting, routing and TLS in one front door.", alts: "Kong, Apigee, AWS API Gateway", concept: "proxies" },
  { area: "Load balancer", pick: "L7 for HTTP, L4 for WebSockets", why: "Health checks, routing algorithms, connection draining.", alts: "ELB/ALB/NLB, HAProxy, Nginx", concept: "load-balancing" },
  { area: "Coordination", pick: "ZooKeeper / etcd", why: "Leader election, service discovery, config, strongly consistent locks.", alts: "Consul", concept: "consensus" },
  { area: "Workflows", pick: "Temporal", why: "Durable multi-step processes with retries, timers and compensation.", alts: "AWS Step Functions, Airflow (batch DAGs)", concept: "idempotency" },
  { area: "Analytics / OLAP", pick: "ClickHouse / Druid", why: "Columnar, fast group-bys over huge event tables.", alts: "BigQuery, Snowflake, Pinot", concept: "indexing" },
];
