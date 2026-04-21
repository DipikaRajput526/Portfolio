import React, { useState } from 'react';
import { X, Circle, RotateCcw, Trophy, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TicTacToe = ({ onClose }) => {
    const [board, setBoard] = useState(Array(9).fill(null));
    const [isXNext, setIsXNext] = useState(true);
    const [winner, setWinner] = useState(null);
    const [winningLine, setWinningLine] = useState([]);

    const calculateWinner = (squares) => {
        const lines = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
            [0, 4, 8], [2, 4, 6], // diagonals
        ];
        for (let i = 0; i < lines.length; i++) {
            const [a, b, c] = lines[i];
            if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
                return { player: squares[a], line: lines[i] };
            }
        }
        return null;
    };

    const handleClick = (i) => {
        if (winner || board[i]) return;

        const newBoard = board.slice();
        newBoard[i] = isXNext ? 'X' : 'O';
        setBoard(newBoard);

        const result = calculateWinner(newBoard);
        if (result) {
            setWinner(result.player);
            setWinningLine(result.line);
        } else if (!newBoard.includes(null)) {
            setWinner('Draw');
        } else {
            setIsXNext(!isXNext);
        }
    };

    const resetGame = () => {
        setBoard(Array(9).fill(null));
        setIsXNext(true);
        setWinner(null);
        setWinningLine([]);
    };

    return (
        <div className="flex flex-col items-center justify-center p-8 bg-white/80 backdrop-blur-xl rounded-3xl border border-sky-100 shadow-2xl max-w-sm mx-auto">
            <div className="flex items-center justify-between w-full mb-8">
                <div className={`flex items-center gap-2 px-4 py-2 rounded-2xl transition-all duration-300 ${isXNext && !winner ? 'bg-sky-500 text-white shadow-lg shadow-sky-200' : 'bg-slate-50 text-slate-400'}`}>
                    <X className="w-5 h-5" />
                    <span className="font-bold">Player X</span>
                </div>
                <div className={`flex items-center gap-2 px-4 py-2 rounded-2xl transition-all duration-300 ${!isXNext && !winner ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-200' : 'bg-slate-50 text-slate-400'}`}>
                    <Circle className="w-5 h-5" />
                    <span className="font-bold">Player O</span>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-3 bg-slate-100 p-3 rounded-2xl shadow-inner mb-8">
                {board.map((square, i) => (
                    <motion.button
                        key={i}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`w-20 h-20 bg-white rounded-xl flex items-center justify-center shadow-sm text-3xl font-black transition-colors duration-200
                            ${winningLine.includes(i) ? 'bg-emerald-500 text-white' : 'hover:bg-sky-50'}
                            ${!square && !winner ? 'cursor-pointer' : 'cursor-default'}
                        `}
                        onClick={() => handleClick(i)}
                    >
                        {square === 'X' && <X className="w-10 h-10 text-sky-500" strokeWidth={3} />}
                        {square === 'O' && <Circle className="w-10 h-10 text-indigo-500" strokeWidth={3} />}
                    </motion.button>
                ))}
            </div>

            <AnimatePresence mode="wait">
                {winner ? (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex flex-col items-center gap-4 w-full"
                    >
                        <div className="flex items-center gap-2 text-2xl font-black text-slate-800">
                            {winner === 'Draw' ? (
                                <span>It's a Draw! 🤝</span>
                            ) : (
                                <span className="flex items-center gap-2">
                                    <Trophy className="w-8 h-8 text-amber-500" />
                                    Player {winner} Wins!
                                </span>
                            )}
                        </div>
                        <button
                            onClick={resetGame}
                            className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-sky-200 hover:-translate-y-0.5 transition-all duration-300"
                        >
                            <RotateCcw className="w-5 h-5" /> Play Again
                        </button>
                    </motion.div>
                ) : (
                  <button
                      onClick={resetGame}
                      className="text-slate-400 hover:text-sky-500 flex items-center gap-2 font-bold transition-colors"
                  >
                      <RotateCcw className="w-4 h-4" /> Reset Match
                  </button>
                )}
            </AnimatePresence>
        </div>
    );
};

export default TicTacToe;
