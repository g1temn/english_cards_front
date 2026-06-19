import GeneralInfoCard from "../components/GeneralInfoCard";
import TestResultCard from "../components/TestResultCard";

import StyleIcon from "@mui/icons-material/Style";
import QuizIcon from "@mui/icons-material/Quiz";
import ScoreboardIcon from "@mui/icons-material/Scoreboard";

export default function Profile() {
  const profile = {
    username: "Kalish",
    signInDate: "12-12-2025",
  };
  return (
    <section className="w-full min-h-screen bg-bg-main px-10 pt-20">
      {/* profile name */}
      <div className="w-full flex flex-col gap-1.5 font-plus-jakarta-sans text-text-main">
        <h2 className="text-5xl font-bold">Hello, {profile.username}!</h2>
        <p className="text-xl">
          You joined our community on {profile.signInDate}
        </p>
      </div>

      {/* general info */}
      <div className="w-full flex flex-col gap-3.5 mt-10">
        <h2 className="font-plus-jakarta-sans text-text-main text-3xl font-medium">
          General info:
        </h2>
        <div className="w-full grid grid-cols-1 gap-3.5 sm:grid-cols-3">
          <GeneralInfoCard
            cardTitle="Total cards"
            cardValue="7"
            cardIcon={<StyleIcon />}
          />
          <GeneralInfoCard
            cardTitle="Tests taken"
            cardValue="10"
            cardIcon={<QuizIcon />}
          />
          <GeneralInfoCard
            cardTitle="Avg. score"
            cardValue="95%"
            cardIcon={<ScoreboardIcon />}
          />
        </div>
      </div>

      {/* recent tests' results */}
      <div className="mt-10 w-full flex flex-col gap-3.5">
        <h2 className="font-plus-jakarta-sans text-text-main text-3xl font-medium">
          Recent tests' results:
        </h2>
        <div className="w-full flex flex-col gap-2.5">
            <TestResultCard testDate="10-10-2026" testScore={90}/>
            <TestResultCard testDate="10-10-2026" testScore={50}/>
            <TestResultCard testDate="10-10-2026" testScore={30}/>
            <TestResultCard testDate="10-10-2026" testScore={10}/>
        </div>
      </div>
    </section>
  );
}
