const sheets = [
  {
    src: "/foundations/topic-art.webp",
    rows: 2,
    topics: ["arrays", "linear-search", "strings", "hashing", "sorting", "recursion"],
  },
  {
    src: "/roadmap/interview.webp",
    rows: 3,
    topics: [null, "two-pointers", "sliding-window", "prefix-sums", "binary-search", "merge-intervals", "maximum-subarray", "cyclic-sort"],
  },
  {
    src: "/roadmap/structures.webp",
    rows: 3,
    topics: [null, "lists", "fast-slow-pointers", "stacks", "monotonic-stack", "heaps", "two-heaps", "trees", "tries"],
  },
  {
    src: "/roadmap/prep.webp",
    rows: 3,
    topics: [null, "graphs", "union-find", "shortest-paths", "dependencies", "subsets", "greedy", "dp"],
  },
];

// Each entry follows its sheet's tile order. Empty cells still occupy a slot.
const artworkByTopic = new Map(
  sheets.flatMap(({ src, rows, topics }) =>
    topics.flatMap((topic, slot) => topic === null ? [] : [[topic, {
      src,
      rows,
      x: (slot % 3) * 50,
      y: Math.floor(slot / 3) * 100 / (rows - 1),
    }] as const])
  )
);

export function TopicArtwork({ topicIds, className }: { topicIds: readonly string[]; className: string }) {
  const topic = topicIds.find((id) => artworkByTopic.has(id));
  const art = topic && artworkByTopic.get(topic);
  if (!art) return null;

  return <span className={className} aria-hidden="true" style={{
    backgroundImage: `url("${art.src}")`,
    backgroundPosition: `${art.x}% ${art.y}%`,
    backgroundSize: `300% ${art.rows * 100}%`,
    backgroundRepeat: "no-repeat",
  }} />;
}
