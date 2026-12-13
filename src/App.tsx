import { Layout } from "./components/Layout";
import { ProgressProvider } from "./lib/progress";
import { Link, RouterProvider, useRouter } from "./lib/router";
import Dashboard from "./pages/Dashboard";
import DefinitionsPage from "./pages/DefinitionsPage";
import FormulasPage from "./pages/FormulasPage";
import MathLab from "./pages/MathLab";
import PaperPage from "./pages/PaperPage";
import PlanPage from "./pages/PlanPage";
import QuestionBank from "./pages/QuestionBank";
import QuizPage from "./pages/QuizPage";
import SuggestionPage from "./pages/SuggestionPage";
import TopicDetail from "./pages/TopicDetail";
import TopicsPage from "./pages/TopicsPage";

function NotFound({ path }: { path: string }) {
  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      <p className="display text-6xl font-semibold text-line">404</p>
      <h1 className="display mt-2 text-3xl font-semibold text-ink">That page is not in the kit.</h1>
      <p className="mt-2 text-[15px] text-muted">The route “{path}” does not exist. Everything is one click away from the overview.</p>
      <Link to="/" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-forest px-4 py-2.5 text-[14.5px] font-bold text-[#f7f3e8]">
        Back to overview
      </Link>
    </div>
  );
}

function CurrentPage() {
  const { path } = useRouter();

  if (path === "/") return <Dashboard />;
  if (path === "/suggestion") return <SuggestionPage />;
  if (path === "/plan") return <PlanPage />;
  if (path === "/topics") return <TopicsPage />;
  if (path.startsWith("/topics/")) {
    const id = path.split("/")[2] ?? "";
    return <TopicDetail id={id} />;
  }
  if (path === "/questions") return <QuestionBank />;
  if (path === "/math") return <MathLab />;
  if (path === "/paper") return <PaperPage />;
  if (path === "/definitions") return <DefinitionsPage />;
  if (path === "/formulas") return <FormulasPage />;
  if (path === "/quiz") return <QuizPage />;
  return <NotFound path={path} />;
}

export default function App() {
  return (
    <ProgressProvider>
      <RouterProvider>
        <Layout>
          <CurrentPage />
        </Layout>
      </RouterProvider>
    </ProgressProvider>
  );
}
