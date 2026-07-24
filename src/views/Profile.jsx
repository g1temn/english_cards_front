import { useState, useEffect } from "react";
import { profileService } from "../api/profileService";
import { testService } from "../api/testService";
import { localTimeFormater } from "../utils/localTimeFormater";

import GeneralInfoCard from "../components/GeneralInfoCard";
import TestResultCard from "../components/TestResultCard";
import LoadingScreen from "../components/LoadingScreen";

import StyleIcon from "@mui/icons-material/Style";
import QuizIcon from "@mui/icons-material/Quiz";
import ScoreboardIcon from "@mui/icons-material/Scoreboard";

import { useNavigate } from "react-router-dom";
import { useMessage } from "../components/MessageProvider";
import { useAuth } from "../components/AuthContext";
import { authService } from "../api/authService";

export default function Profile() {
  const [profile, setProfile] = useState({});
  const [generalInfo, setGeneralInfo] = useState({});
  const [recentTests, setRecentTests] = useState([]);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);

  const { logout } = useAuth();
  const { addMessage } = useMessage();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      navigate("/");
      await logout();
      addMessage("Logged you successfully!", false);
    } catch (error) {
      addMessage("Couldn't log out!", true);
    }
  };

  const handleUserDeletion = async () => {
    try {
      await authService.deleteUser();
      await logout();
      addMessage("User has been deleted permanently!", false);
    } catch (error) {
      addMessage("Couldn't delete the user permanently!", true);
    }
  };

  useEffect(() => {
    const getProfileData = async () => {
      try {
        setIsLoadingProfile(true);

        const profileData = await profileService.getProfileData();
        setProfile(profileData);

        const generalInfoData = await profileService.getGeneralInfo();
        setGeneralInfo(generalInfoData);

        const testRecordsData = await testService.getRecentTests();
        setRecentTests(testRecordsData);

        addMessage("Fetched your profile's data successfully!", false);
      } catch (error) {
        addMessage("Couldn't fetch your profile's data!", true);
      } finally {
        setIsLoadingProfile(false);
      }
    };

    getProfileData();
  }, []);

  return (
    <section className="w-full min-h-screen bg-bg-main px-10 pt-20">
      {isLoadingProfile ? (
        <LoadingScreen />
      ) : (
        <>
          {/* profile name */}
          <div className="w-full flex flex-col gap-1.5 font-plus-jakarta-sans text-text-main">
            <h2 className="text-5xl font-bold">Hello, {profile.userName}!</h2>
            <h2 className="text-xl opacity-60">{profile.email}</h2>
            <p className="text-xl">
              You joined our community on{" "}
              {localTimeFormater(profile.createdAt + "Z")}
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
                cardValue={generalInfo.totalCards}
                cardIcon={<StyleIcon />}
              />
              <GeneralInfoCard
                cardTitle="Tests taken"
                cardValue={generalInfo.testsTaken}
                cardIcon={<QuizIcon />}
              />
              <GeneralInfoCard
                cardTitle="Avg. score"
                cardValue={Math.round(generalInfo.avgScore)}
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
              {recentTests.map((t) => (
                <TestResultCard
                  key={t.testId}
                  testDate={localTimeFormater(t.takenAt + "Z")}
                  testScore={t.score}
                />
              ))}
            </div>
          </div>

          {/* logout and delete account btns */}
          <div className="flex flex-col w-full mt-10 gap-2 font-plus-jakarta-sans sm:flex-row">
            <button
              onClick={handleLogout}
              className=" text-xl w-full text-white bg-text-main py-2 px-3.5 rounded-lg font-semibold transition hover:brightness-90 duration-150 sm:max-w-fit"
            >
              Logout
            </button>
            <button
              onClick={handleUserDeletion}
              className=" text-xl w-full text-white bg-red-800 py-2 px-3.5 rounded-lg font-semibold transition hover:brightness-90 duration-150 sm:max-w-fit"
            >
              Delete Account
            </button>
          </div>
        </>
      )}
    </section>
  );
}
