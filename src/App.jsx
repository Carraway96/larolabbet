import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import SiteLayout from "./components/SiteLayout";
import HomePage from "./pages/HomePage";
import SubjectPage from "./pages/SubjectPage";
import WorkAreaPage from "./pages/WorkAreaPage";
import NotFoundPage from "./pages/NotFoundPage";
import ConceptTrainingPage from "./pages/ConceptTrainingPage";
import EgyptTrainingPage from "./pages/EgyptTrainingPage";

const GeographyGamePage = lazy(() => import("./pages/GeographyGamePage"));
const EconomicsPage = lazy(() => import("./pages/EconomicsPage"));

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="amne/:subjectId" element={<SubjectPage />} />
        <Route path="arbetsomrade/:areaId" element={<WorkAreaPage />} />
        <Route path="arbetsomrade/samhallsekonomi/kretsloppslabbet" element={
          <Suspense fallback={<p>Laddar spelet…</p>}><EconomicsPage /></Suspense>
        } />
        <Route path="arbetsomrade/samhallsekonomi/konjunkturkollen" element={<Navigate to="/arbetsomrade/samhallsekonomi/kretsloppslabbet" replace />} />
        <Route path="arbetsomrade/demokrati-diktatur-medier/begreppstraning" element={<ConceptTrainingPage />} />
        <Route path="arbetsomrade/flodkulturen-i-egypten/spel" element={<EgyptTrainingPage />} />
        <Route path="arbetsomrade/jordens-inre-och-yttre-krafter/geografispel" element={<Suspense fallback={<p className="geo-loading" role="status">Laddar Världskollen…</p>}><GeographyGamePage /></Suspense>} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
