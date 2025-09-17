function findEulerianPath(edgeList) {
  const nodes = Array.from(new Set(edgeList.flat()));
  const nodeIdx = Object.fromEntries(nodes.map((n, i) => [n, i]));

  // 인접 리스트 생성
  const adjList = Array.from({ length: nodes.length }, () => []);
  for (const [a, b] of edgeList) {
    adjList[nodeIdx[a]].push(nodeIdx[b]);
    adjList[nodeIdx[b]].push(nodeIdx[a]);
  }

  // 각 노드의 차수 계산
  const degrees = adjList.map((neighbors) => neighbors.length);
  const oddNodes = nodes.filter((_, i) => degrees[i] % 2 === 1);

  // 조건 확인
  if (!(oddNodes.length === 0 || oddNodes.length === 2)) {
    return null; // 경로 없음
  }

  // 시작 노드 선택
  let startNode = oddNodes.length > 0 ? oddNodes[0] : nodes[0];

  // 간선 방문 추적
  const usedEdges = new Map();
  for (let i = 0; i < edgeList.length; i++) {
    // 간선의 양 끝 노드와 인덱스로 고유 키 생성
    const [a, b] = edgeList[i];
    const key = [
      Math.min(nodeIdx[a], nodeIdx[b]),
      Math.max(nodeIdx[a], nodeIdx[b]),
      i,
    ].join("-");
    usedEdges.set(key, false);
  }

  const path = [];
  // DFS로 오일러 경로 찾기
  function dfs(u) {
    for (let v of adjList[u]) {
      // 해당 간선 찾기
      for (let i = 0; i < edgeList.length; i++) {
        const [a, b] = edgeList[i];
        const key = [Math.min(u, v), Math.max(u, v), i].join("-");
        // 아직 사용하지 않은 간선이면 방문
        if (
          !usedEdges.get(key) &&
          ((nodeIdx[a] === u && nodeIdx[b] === v) ||
            (nodeIdx[a] === v && nodeIdx[b] === u))
        ) {
          // 양방향 간선 체크
          usedEdges.set(key, true);
          dfs(v);
          break;
        }
      }
    }
    // 경로에 노드 추가
    path.push(nodes[u]);
  }

  dfs(nodeIdx[startNode]);
  return path.reverse();
}

// 테스트
const edges = [
  ["A", "B"],
  ["B", "C"],
  ["B", "D"],
  ["C", "D"],
];
console.log(findEulerianPath(edges));

//조건
// 1. 모든 간선이 정확히 한 번씩 사용되어야 함.
// 2. 홀수 차수 노드가 2개 또는 0개여야함
