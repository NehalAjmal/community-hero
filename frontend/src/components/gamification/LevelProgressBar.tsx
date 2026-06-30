import { getLevel, getProgressPercent, getPointsToNextLevel } from '../../utils/levelUtils';

export default function LevelProgressBar({ points }: { points: number }) {
  const current = getLevel(points);
  const percent = getProgressPercent(points);
  const toNext = getPointsToNextLevel(points);

  return (
    <div className="w-full">
      <div className="flex justify-between items-end mb-2">
        <div>
          <span className="text-xl font-bold text-gray-900">Level {current.level}</span>
          <span className="ml-2 text-sm font-bold text-blue-600 uppercase tracking-wider">{current.title}</span>
        </div>
        <div className="text-xs text-gray-500 font-bold">
          {toNext > 0 ? `${toNext} pts to Level ${current.level + 1}` : 'Max Level reached!'}
        </div>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className="bg-blue-600 h-2 rounded-full transition-all duration-500 ease-out" 
          style={{ width: `${percent}%` }}
        ></div>
      </div>
    </div>
  );
}
