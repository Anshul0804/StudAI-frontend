// Dashboard.jsx - REDESIGNED VERSION
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import TopicCard from "../components/TopicCard.jsx";
import { 
  Sparkles, 
  Search, 
  User, 
  LogOut, 
  Bell,
  ChevronRight,
  Zap,
  Target,
  BarChart3,
  Plus,
  Filter,
  Brain,
  BookOpen,
  Clock,
  Trophy,
  HelpCircle
} from "lucide-react";

export default function Dashboard() {
  const { token, user } = useAuth();
  const navigate = useNavigate();
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    topicName: "",
    difficulty: "Medium",
  });
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  const loadTopics = async () => {
    try {
      setLoading(true);
      const data = await apiRequest("/api/topics", {}, token);
      setTopics(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTopics();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onGenerate = async (e) => {
    e.preventDefault();
    if (!form.topicName.trim()) return;
    setError("");

    try {
      setGenerating(true);
      const topic = await apiRequest(
        "/api/topics/generate",
        {
          method: "POST",
          body: JSON.stringify(form),
        },
        token
      );
      navigate(`/topics/${topic._id}`);
    } catch (err) {
      setError(err.message || "Failed to generate study pack");
    } finally {
      setGenerating(false);
    }
  };

  // Filter topics based on difficulty
  const filteredTopics = topics.filter(topic => {
    if (filter === "all") return true;
    return topic.difficulty?.toLowerCase() === filter.toLowerCase();
  });

  // User greeting based on time of day
  const getTimeGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      
      

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section - REDESIGNED */}
        <div className="mb-10">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Design Your Learning Journey
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Let AI architect your perfect study plan. Generate comprehensive learning packs tailored to your needs.
            </p>
          </div>

          {/* Generate Card - ENHANCED */}
          <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 md:p-8 shadow-xl border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-emerald-100">
                  <Sparkles className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Create Study Pack</h2>
                  <p className="text-sm text-gray-500">AI-powered personalized learning materials</p>
                </div>
              </div>
              <span className="hidden md:inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
                <Zap className="w-3 h-3 mr-1" /> AI Powered
              </span>
            </div>

            <form onSubmit={onGenerate} className="space-y-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      name="topicName"
                      placeholder="What topic would you like to master today?"
                      value={form.topicName}
                      onChange={onChange}
                      className="w-full pl-12 pr-4 py-4 rounded-xl bg-white border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 focus:ring-opacity-50 focus:outline-none transition-all placeholder-gray-400"
                    />
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <select
                    name="difficulty"
                    value={form.difficulty}
                    onChange={onChange}
                    className="px-4 py-4 rounded-xl bg-white border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 focus:ring-opacity-50 focus:outline-none transition-all min-w-[140px]"
                  >
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                  
                  <button
                    type="submit"
                    disabled={generating || !form.topicName.trim()}
                    className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center min-w-[200px]"
                  >
                    {generating ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5 mr-2" />
                        Generate Study Pack
                      </>
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-200">
                  <p className="text-red-700 text-sm flex items-center">
                    <span className="mr-2">⚠️</span>
                    {error}
                  </p>
                </div>
              )}
            </form>

            {/* Quick Suggestions */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <p className="text-sm text-gray-500 mb-3">Try these popular topics:</p>
              <div className="flex flex-wrap gap-2">
                {["Machine Learning", "Organic Chemistry", "World War II", "Calculus", "Photosynthesis"].map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setForm(f => ({ ...f, topicName: topic }))}
                    className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium transition-colors"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Topics Section - ENHANCED */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Your Study Packs</h2>
              <p className="text-gray-600 mt-1">Continue your learning journey</p>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Filter Tabs */}
              <div className="flex bg-gray-100 rounded-xl p-1">
                {["all", "Easy", "Medium", "Hard"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      filter === f
                        ? "bg-white text-emerald-700 shadow-sm"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {f === "all" ? "All" : f}
                  </button>
                ))}
              </div>
              
              {/* Stats */}
              <div className="hidden md:flex items-center space-x-6 text-sm">
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-4 h-4 text-emerald-600" />
                  <span className="text-gray-700">{topics.length} total packs</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Target className="w-4 h-4 text-emerald-600" />
                  <span className="text-gray-700">
                    {Math.round(topics.reduce((acc, t) => acc + (t.completion || 0), 0) / topics.length || 0)}% avg progress
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-2xl p-6 border border-gray-200 animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/4 mb-6"></div>
                  <div className="h-2 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-2 bg-gray-200 rounded w-2/3 mb-6"></div>
                  <div className="h-10 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && filteredTopics.length === 0 && (
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-12 border-2 border-dashed border-gray-300 text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No study packs yet</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto">
                Generate your first AI-powered study pack above. We'll organize everything into modules, flashcards, and practice questions.
              </p>
              <button
                onClick={() => document.querySelector('input[name="topicName"]').focus()}
                className="inline-flex items-center px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                <Plus className="w-5 h-5 mr-2" />
                Create Your First Pack
              </button>
            </div>
          )}

          {/* Topics Grid */}
          {!loading && filteredTopics.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTopics.map((topic) => (
                <TopicCard key={topic._id || topic.id} topic={topic} />
              ))}
            </div>
          )}

          {/* View All Link */}
          {!loading && filteredTopics.length > 6 && (
            <div className="text-center pt-8">
              <button className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-semibold">
                View All Study Packs
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}