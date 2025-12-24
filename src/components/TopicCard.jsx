// TopicCard.jsx - REDESIGNED VERSION
import { Link } from "react-router-dom";
import ProgressBar from "./ProgressBar.jsx";
import { 
  BookOpen, 
  FileText, 
  HelpCircle,
  Clock,
  ChevronRight,
  Zap,
  MoreVertical,
  TrendingUp
} from "lucide-react";

export default function TopicCard({ topic }) {
  const difficulty = topic.difficulty || "Medium";

  const difficultyClasses = {
    Easy: "bg-emerald-100 text-emerald-800",
    Medium: "bg-amber-100 text-amber-800",
    Hard: "bg-rose-100 text-rose-800",
  };

  const difficultyIcons = {
    Easy: "🌱",
    Medium: "⚡",
    Hard: "🔥",
  };

  const difficultyClassName =
    difficultyClasses[difficulty] || difficultyClasses["Medium"];

  const createdAt = topic.createdAt
    ? new Date(topic.createdAt).toLocaleDateString(undefined, {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "";

  const stats = topic.stats || {};
  const modules = stats.modules ?? 0;
  const flashcards = stats.flashcards ?? 0;
  const mcqs = stats.mcqs ?? 0;
  const progress = Math.round(topic.completion ?? 0);

  // Calculate estimated time
  const estimatedTime = modules * 20 + flashcards * 2 + mcqs * 3; // minutes
  const hours = Math.floor(estimatedTime / 60);
  const minutes = estimatedTime % 60;

  return (
    <div className="group bg-white rounded-2xl p-5 border border-gray-200 hover:border-emerald-300 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${difficultyClassName}`}>
              {difficultyIcons[difficulty] || "⚡"} {difficulty}
            </span>
            {createdAt && (
              <span className="text-xs text-gray-500 flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                {createdAt}
              </span>
            )}
          </div>
          <h3 className="font-bold text-gray-900 text-lg line-clamp-2 group-hover:text-emerald-700 transition-colors">
            {topic.title}
          </h3>
        </div>
        <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <MoreVertical className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* Progress Section */}
      <div className="mb-5">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <div className="flex items-center">
            <TrendingUp className="w-4 h-4 text-emerald-600 mr-1" />
            <span className="text-sm font-bold text-emerald-700">{progress}%</span>
          </div>
        </div>
        <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-gray-50 rounded-xl p-3 text-center">
          <div className="flex items-center justify-center mb-1">
            <BookOpen className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-lg font-bold text-gray-900">{modules}</div>
          <div className="text-xs text-gray-500">Modules</div>
        </div>
        <div className="bg-gray-50 rounded-xl p-3 text-center">
          <div className="flex items-center justify-center mb-1">
            <FileText className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-lg font-bold text-gray-900">{flashcards}</div>
          <div className="text-xs text-gray-500">Flashcards</div>
        </div>
        <div className="bg-gray-50 rounded-xl p-3 text-center">
          <div className="flex items-center justify-center mb-1">
            <HelpCircle className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-lg font-bold text-gray-900">{mcqs}</div>
          <div className="text-xs text-gray-500">MCQs</div>
        </div>
      </div>

      {/* Time Estimate */}
      {estimatedTime > 0 && (
        <div className="mb-5 p-3 bg-emerald-50 rounded-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Clock className="w-4 h-4 text-emerald-600 mr-2" />
              <span className="text-sm font-medium text-emerald-800">Time estimate</span>
            </div>
            <span className="text-sm font-bold text-emerald-900">
              {hours > 0 ? `${hours}h ` : ''}{minutes}m
            </span>
          </div>
        </div>
      )}

      {/* CTA Button */}
      <Link
        to={`/topics/${topic._id || topic.id}`}
        className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold shadow-md hover:shadow-xl transition-all duration-200 group/btn"
      >
        <span>Open Study Pack</span>
        <ChevronRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}