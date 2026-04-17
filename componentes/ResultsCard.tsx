import SummarySection from "@/componentes/SummarySection";
import YourResultSection from "@/componentes/YourResultSection";
import '@/componentes/ResultsCard.css';

const ResultsCard = () => {
  return (
    <div className="resultsCard">
      <div className="yourResultSection">
        <YourResultSection/>
      </div>
      <div className="summarySection">
        <SummarySection/>
      </div>
    </div>
  )
}

export default ResultsCard