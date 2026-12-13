// 3-Level Chess Engine: Casual | Tactical | God Level (Alpha-Beta + MVV-LVA + Quiescence + PST)

const PIECE_VALUES = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
};

// Piece-Square Tables (from White's perspective; mirrored for Black)
const PST = {
  p: [
    [0,  0,  0,  0,  0,  0,  0,  0],
    [50, 50, 50, 50, 50, 50, 50, 50],
    [10, 10, 20, 30, 30, 20, 10, 10],
    [5,  5, 10, 27, 27, 10,  5,  5],
    [0,  0,  0, 24, 24,  0,  0,  0],
    [5, -5,-10,  0,  0,-10, -5,  5],
    [5, 10, 10,-22,-22, 10, 10,  5],
    [0,  0,  0,  0,  0,  0,  0,  0],
  ],
  n: [
    [-50,-40,-30,-30,-30,-30,-40,-50],
    [-40,-20,  0,  0,  0,  0,-20,-40],
    [-30,  0, 12, 16, 16, 12,  0,-30],
    [-30,  5, 16, 22, 22, 16,  5,-30],
    [-30,  0, 16, 22, 22, 16,  0,-30],
    [-30,  5, 12, 16, 16, 12,  5,-30],
    [-40,-20,  0,  5,  5,  0,-20,-40],
    [-50,-40,-30,-30,-30,-30,-40,-50],
  ],
  b: [
    [-20,-10,-10,-10,-10,-10,-10,-20],
    [-10,  0,  0,  0,  0,  0,  0,-10],
    [-10,  0,  8, 12, 12,  8,  0,-10],
    [-10,  6,  6, 12, 12,  6,  6,-10],
    [-10,  0, 12, 12, 12, 12,  0,-10],
    [-10, 10, 10, 10, 10, 10, 10,-10],
    [-10,  6,  0,  0,  0,  0,  6,-10],
    [-20,-10,-10,-10,-10,-10,-10,-20],
  ],
  r: [
    [0,  0,  0,  0,  0,  0,  0,  0],
    [6, 12, 12, 12, 12, 12, 12,  6],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [0,  0,  0,  6,  6,  0,  0,  0],
  ],
  q: [
    [-20,-10,-10, -5, -5,-10,-10,-20],
    [-10,  0,  0,  0,  0,  0,  0,-10],
    [-10,  0,  5,  5,  5,  5,  0,-10],
    [-5,  0,  5,  5,  5,  5,  0, -5],
    [0,  0,  5,  5,  5,  5,  0, -5],
    [-10,  5,  5,  5,  5,  5,  0,-10],
    [-10,  0,  5,  0,  0,  0,  0,-10],
    [-20,-10,-10, -5, -5,-10,-10,-20],
  ],
  k: [
    [-30,-40,-40,-50,-50,-40,-40,-30],
    [-30,-40,-40,-50,-50,-40,-40,-30],
    [-30,-40,-40,-50,-50,-40,-40,-30],
    [-30,-40,-40,-50,-50,-40,-40,-30],
    [-20,-30,-30,-40,-40,-30,-30,-20],
    [-10,-20,-20,-20,-20,-20,-20,-10],
    [20, 20,  0,  0,  0,  0, 20, 20],
    [20, 30, 10,  0,  0, 10, 30, 20],
  ],
};

function evaluateBoard(chess) {
  if (chess.isCheckmate()) {
    return chess.turn() === 'w' ? -99999 : 99999;
  }
  if (chess.isDraw() || chess.isStalemate() || chess.isThreefoldRepetition()) {
    return 0;
  }

  const board = chess.board();
  let score = 0;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const sq = board[r][c];
      if (!sq) continue;
      const base = PIECE_VALUES[sq.type] || 0;
      const pstRow = sq.color === 'w' ? r : 7 - r;
      const pos = PST[sq.type] ? PST[sq.type][pstRow][c] : 0;
      if (sq.color === 'w') score += base + pos;
      else score -= base + pos;
    }
  }

  // Slight bonus for giving check
  if (chess.inCheck()) {
    score += chess.turn() === 'w' ? -35 : 35;
  }

  return score;
}

function orderMoves(moves) {
  return moves.sort((a, b) => {
    let scoreA = 0;
    let scoreB = 0;
    if (a.captured) scoreA += 10 * PIECE_VALUES[a.captured] - PIECE_VALUES[a.piece];
    if (b.captured) scoreB += 10 * PIECE_VALUES[b.captured] - PIECE_VALUES[b.piece];
    if (a.promotion) scoreA += PIECE_VALUES[a.promotion];
    if (b.promotion) scoreB += PIECE_VALUES[b.promotion];
    if (a.san.includes('+')) scoreA += 45;
    if (b.san.includes('+')) scoreB += 45;
    return scoreB - scoreA;
  });
}

function quiescence(chess, alpha, beta, maximizing, deadline) {
  const standPat = evaluateBoard(chess);
  if (performance.now() > deadline) return standPat;

  if (maximizing) {
    if (standPat >= beta) return beta;
    if (alpha < standPat) alpha = standPat;

    const captures = orderMoves(chess.moves({ verbose: true }).filter((m) => m.captured || m.promotion));
    for (const move of captures) {
      chess.move(move);
      const score = quiescence(chess, alpha, beta, false, deadline);
      chess.undo();
      if (score >= beta) return beta;
      if (score > alpha) alpha = score;
    }
    return alpha;
  } else {
    if (standPat <= alpha) return alpha;
    if (beta > standPat) beta = standPat;

    const captures = orderMoves(chess.moves({ verbose: true }).filter((m) => m.captured || m.promotion));
    for (const move of captures) {
      chess.move(move);
      const score = quiescence(chess, alpha, beta, true, deadline);
      chess.undo();
      if (score <= alpha) return alpha;
      if (score < beta) beta = score;
    }
    return beta;
  }
}

function alphabeta(chess, depth, alpha, beta, maximizing, useQuiescence, deadline) {
  if (chess.isGameOver()) return evaluateBoard(chess);
  if (depth === 0 || performance.now() > deadline) {
    return useQuiescence
      ? quiescence(chess, alpha, beta, maximizing, deadline)
      : evaluateBoard(chess);
  }

  const moves = orderMoves(chess.moves({ verbose: true }));

  if (maximizing) {
    let maxEval = -Infinity;
    for (const move of moves) {
      chess.move(move);
      const ev = alphabeta(chess, depth - 1, alpha, beta, false, useQuiescence, deadline);
      chess.undo();
      if (ev > maxEval) maxEval = ev;
      if (ev > alpha) alpha = ev;
      if (beta <= alpha) break;
    }
    return maxEval;
  } else {
    let minEval = Infinity;
    for (const move of moves) {
      chess.move(move);
      const ev = alphabeta(chess, depth - 1, alpha, beta, true, useQuiescence, deadline);
      chess.undo();
      if (ev < minEval) minEval = ev;
      if (ev < beta) beta = ev;
      if (beta <= alpha) break;
    }
    return minEval;
  }
}

// Grandmaster opening replies for Black against common White openings (God Level)
const OPENING_BOOK = {
  'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1': ['c5', 'e5'],
  'rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1': ['d5', 'Nf6'],
  'rnbqkbnr/pppppppp/8/8/2P5/8/PP1PPPPP/RNBQKBNR b KQkq - 0 1': ['e5', 'Nf6'],
  'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2': ['Nc6'],
  'rnbqkbnr/pp1ppppp/8/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2': ['d6', 'Nc6'],
};

export function getBestChessMove(chess, level = 'god') {
  const moves = chess.moves({ verbose: true });
  if (moves.length === 0) return null;

  // Level 1: Casual (mostly random with slight preference for captures)
  if (level === 'easy') {
    if (Math.random() < 0.65) {
      return moves[Math.floor(Math.random() * moves.length)];
    }
    const ordered = orderMoves([...moves]);
    return ordered[0];
  }

  // God Level Opening Book
  if (level === 'god') {
    const bookReplies = OPENING_BOOK[chess.fen()];
    if (bookReplies) {
      const pick = bookReplies[Math.floor(Math.random() * bookReplies.length)];
      const found = moves.find((m) => m.san === pick);
      if (found) return found;
    }
  }

  // Level 2: Tactical (depth 2, no quiescence) | Level 3: God Level (depth 3 + quiescence + 750ms budget)
  const depth = level === 'medium' ? 2 : 3;
  const useQuiescence = level === 'god';
  const deadline = performance.now() + (level === 'god' ? 800 : 350);

  const isBlack = chess.turn() === 'b';
  const ordered = orderMoves([...moves]);
  let bestMove = ordered[0];
  let bestScore = isBlack ? Infinity : -Infinity;

  for (const move of ordered) {
    chess.move(move);
    const score = alphabeta(
      chess,
      depth - 1,
      -Infinity,
      Infinity,
      isBlack, // if AI is black, next turn is white (maximizing)
      useQuiescence,
      deadline
    );
    chess.undo();

    if (isBlack) {
      if (score < bestScore) {
        bestScore = score;
        bestMove = move;
      }
    } else {
      if (score > bestScore) {
        bestScore = score;
        bestMove = move;
      }
    }
  }

  return bestMove;
}
