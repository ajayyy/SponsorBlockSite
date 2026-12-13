import React, { useEffect } from "react";

import Layout from "../components/layout";
import Seo from "../components/seo";
import "../components/wrap.scss";

const API_BASE = "https://sponsor.ajay.app";
const endpoint = `${API_BASE}/api/wrap`;

const pages = [
    UserIDPage,
    HelloPage,
    TimeSavedPage,
    TopSubmission,
    TopChannel
];

function WrapPage() {
    const [currentPage, setCurrentPage] = React.useState(0);
    const [userID, setUserID] = React.useState(null);
    const [data, setData] = React.useState(null);

    useEffect(() => {
        setData(null);
        setCurrentPage(0);

        if (userID) {
            fetch(`${endpoint}?year=2026&userID=${userID}`)
            .then((result) => result.json())
            .then((d) => {
                setData(d);
                setCurrentPage(1);
            });
        }
    }, [userID]);

    useEffect(() => {
        const handler = (e) => {
            if (e.key === "ArrowRight") {
                console.log(currentPage, pages.length - 1, currentPage + 1)
                setCurrentPage(Math.min(pages.length - 1, currentPage + 1));
                e.preventDefault();
            } else if (e.key === "ArrowLeft") {
                setCurrentPage(Math.max(userID ? 1 : 0, currentPage - 1));
                e.preventDefault();
            }
        };

        document.addEventListener("keydown", handler);
        return () => {
            document.removeEventListener("keydown", handler);
        };
    }, [currentPage]);

    return ((
        <Layout >
            <Seo title="About" />

            <div className="container">
                {pages.map((page, i) => {
                    return React.createElement(page, {
                        previous: currentPage > i,
                        active: currentPage === i && data !== null,
                        next: currentPage < i,
                        data,
                        key: i,
                        userID,
                        setUserID,
                        setCurrentPage
                    });
                })}

            </div>
        </Layout>
        
    ));
}


function HelloPage(props) {
    return (
        <div className={`page ${props.previous ? "previous" : ""} ${props.active ? "active" : ""} ${props.next ? "next" : ""}`}>
            <div className="title1name">
                HELLO
            </div>

            <div className="username">
                {props.data?.username ?? "whoever you are"} !1!
            </div>
        </div>
    )
};

function TimeSavedPage(props) {
    const timeSaved = props.data?.sponsorBlock?.totalMinutesSaved;
    const years = Math.floor(timeSaved / 60 / 24 / 365);
    const days = Math.floor(timeSaved / 60 / 24) % 365;
    const hours = Math.floor(timeSaved / 60) % 24;
    const minutes = (timeSaved % 60).toFixed(0)
    return (
        <div className={`page ${props.previous ? "previous" : ""} ${props.active ? "active" : ""} ${props.next ? "next" : ""}`}>
            <div className="title1">
                You've saved people
            </div>

            <div className="time">
                <span className="years">{years > 0 ? `${years} years ` : ""}</span>
                <span className="days">{days > 0 ? `${days} days ` : ""}</span>
                <span className="hours">{hours > 0 ? `${hours} hours ` : ""}</span>
                <span className="minutes">{minutes > 0 ? `${minutes} minutes ` : ""}</span>
            </div>

            <div className="title2">
                of their lives
            </div>

            <div className="subtitle">
                {getStatement(timeSaved)}
            </div>
        </div>
    )
};

function UserIDPage(props) {
    const [userIDValue, setUserIDValue] = React.useState(props.userID);
    return (
        <div className={`page ${props.previous ? "previous" : ""} ${props.active ? "active" : ""} ${props.next ? "next" : ""}`}>
            <div className="userIDBox">
                <input 
                    id="publicUserID" 
                    className="option-text-box" 
                    type="text"
                    placeholder="Enter public userID"
                    onChange={(e) => {
                        setUserIDValue(e.target.value);
                    }}/>

                <a
                    className="option-link" 
                    target="_blank" 
                    rel="noreferrer"
                    onClick={() => {
                        if (userIDValue) {
                            props.setUserID(userIDValue);
                        }
                    }}>
                    <div className={"option-button side-by-side inline"}>
                        LETS GO
                    </div>
                </a>
            </div>
        </div>
    )
};

function getStatement(timeSaved) {
    if (timeSaved === 0) {
        return "At least you tried";
    } else if (timeSaved < 5) {
        return "That is something...";
    } else if (timeSaved < 15) {
        return "One free YouTube video for them";
    } else if (timeSaved < 60) {
        return "You have saved the entire world";
    } else if (timeSaved < 60 * 24) {
        return "I'm sure the extra hours they were able to spend of on tiktok was very nice";
    } else if (timeSaved < 60 * 24 * 7) {
        return "woah a few days??!???";
    } else if (timeSaved < 60 * 24 * 106) {
        return "erkinalp";
    } else if (timeSaved < 60 * 24 * 200) {
        return "That's the equivilent one year of sleeping";
    } else if (timeSaved < 60 * 24 * 365) {
        return "filler";
    } else if (timeSaved < 60 * 24 * 365 * 1.5) {
        return "Huh, more than the whole year?";
    } else {
        return "That probably means you're a a well respected and good natured contributor";
    }
}

function TopSubmission(props) {
    const topSubmissions = props.data?.sponsorBlock?.topSubmissions ?? [];
    return (
        <div className={`page ${props.previous ? "previous" : ""} ${props.active ? "active" : ""} ${props.next ? "next" : ""}`}>
            <div className="title1">
                Where did you <span>submit??</span>
            </div>

            <div className="topSubmissions">
                <iframe src={`https://www.youtube.com/embed/${topSubmissions[0]?.videoID}`} />

                <div>
                    <div className="submissions">
                        {topSubmissions[0]?.max?.toLocaleString()} views
                        <span className="red-ex">!!1!</span>
                    </div>
                </div>
            </div>
        </div>
    )
};

function TopChannel(props) {
    const topSubmission = (props.data?.sponsorBlock?.submissionsPerChannel ?? [])[0];

    return (
        <div className={`page ${props.previous ? "previous" : ""} ${props.active ? "active" : ""} ${props.next ? "next" : ""}`}>
            <div className="title1">
                Looks like you hated <span>someone....</span>
            </div>

            <div className="topSubmissions">
                <img src={`https://unavatar.io/youtube/${topSubmission?.channelID}`} width={300}/>

                <div>
                    <div className="submissions">
                        {topSubmission?.count?.toLocaleString()} submissions
                        <span className="red-ex">!!1!</span>
                    </div>
                </div>
            </div>
        </div>
    )
};

function Page3(props) {
    return (
        <div className={`page ${props.previous ? "previous" : ""} ${props.active ? "active" : ""} ${props.next ? "next" : ""}`}>
            GPOPOGNGF
        </div>
    )
};

export const Head = () => <body className="wrap2026" />

export default WrapPage;
