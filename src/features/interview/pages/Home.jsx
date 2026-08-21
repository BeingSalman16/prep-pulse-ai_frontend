import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import "../style/home.scss";
import { useInterview } from "../hooks/useInterview.js";
import Loader from "../../../components/Loader.jsx";

const DESKTOP_MIN_WIDTH = 1024;

const Home = () => {
    const { loading, generateReport, reports } = useInterview();

    const [jobDescription, setJobDescription] = useState("");
    const [selfDescription, setSelfDescription] = useState("");
    const [resumeName, setResumeName] = useState("");
    const [isDesktop, setIsDesktop] = useState(
        () => window.innerWidth >= DESKTOP_MIN_WIDTH
    );

    const resumeInputRef = useRef(null);
    const navigate = useNavigate();

    // ---------------------------------------------------------
    // SCREEN SIZE
    // ---------------------------------------------------------

    useEffect(() => {
        const handleResize = () => {
            setIsDesktop(window.innerWidth >= DESKTOP_MIN_WIDTH);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    // ---------------------------------------------------------
    // RESUME VALIDATION
    // ---------------------------------------------------------

    const handleResumeChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) {
            setResumeName("");
            return;
        }

        const maxSize = 3 * 1024 * 1024;

        if (file.size > maxSize) {
            alert("Resume size must be less than 3MB.");
            e.target.value = "";
            setResumeName("");
            return;
        }

        const allowedTypes = [
            "application/pdf",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ];

        if (!allowedTypes.includes(file.type)) {
            alert("Please upload only PDF or DOCX files.");
            e.target.value = "";
            setResumeName("");
            return;
        }

        setResumeName(file.name);
    };

    // ---------------------------------------------------------
    // GENERATE REPORT
    // ---------------------------------------------------------

    const handleGenerateReport = async () => {
        const resumeFile = resumeInputRef.current?.files?.[0];

        if (!jobDescription.trim()) {
            alert("Please provide the Target Job Description.");
            return;
        }

        if (!resumeFile) {
            alert("Please upload your Resume.");
            return;
        }

        if (!selfDescription.trim()) {
            alert("Please provide your Self Description.");
            return;
        }

        try {
            const response = await generateReport({
                jobDescription: jobDescription.trim(),
                selfDescription: selfDescription.trim(),
                resumeFile,
            });

            if (!response?._id) {
                console.error("Interview report ID missing:", response);
                alert("Failed to generate interview plan.");
                return;
            }

            navigate(`/interview/${response._id}`);
        } catch (error) {
            console.error("Generate Report Error:", error);
            alert(
                "Something went wrong while generating your interview plan."
            );
        }
    };

    // ---------------------------------------------------------
    // NEW INTERVIEW
    // ---------------------------------------------------------

    const handleNewInterview = () => {
        setJobDescription("");
        setSelfDescription("");
        setResumeName("");

        if (resumeInputRef.current) {
            resumeInputRef.current.value = "";
        }

        navigate("/");
    };

    // ---------------------------------------------------------
    // OPEN REPORT
    // ---------------------------------------------------------

    const handleOpenReport = (id) => {
        navigate(`/interview/${id}`);
    };

    // ---------------------------------------------------------
    // LOADING
    // ---------------------------------------------------------

    if (loading) {
        return <Loader />;
    }

    // ---------------------------------------------------------
    // MOBILE / TABLET
    // ---------------------------------------------------------

    if (!isDesktop) {
        return (
            <div className="home-page">
                <main className="desktop-required-screen">
                    <div className="desktop-required-card">
                        <div className="desktop-required-icon">
                            <svg
                                width="42"
                                height="42"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <rect
                                    x="2"
                                    y="3"
                                    width="20"
                                    height="14"
                                    rx="2"
                                />
                                <line x1="8" y1="21" x2="16" y2="21" />
                                <line x1="12" y1="17" x2="12" y2="21" />
                            </svg>
                        </div>

                        <span className="desktop-required-badge">
                            DESKTOP APPLICATION
                        </span>

                        <h1>
                            Please Open InterviewAI on a Desktop
                        </h1>

                        <p>
                            This application is optimized for laptop and
                            desktop screens. Please open InterviewAI on a
                            larger screen for the best experience.
                        </p>

                        <div className="desktop-required-divider" />

                        <div className="desktop-required-info">
                            <div className="desktop-required-info__item">
                                <svg
                                    width="17"
                                    height="17"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <rect
                                        x="2"
                                        y="3"
                                        width="20"
                                        height="14"
                                        rx="2"
                                    />
                                    <line x1="8" y1="21" x2="16" y2="21" />
                                    <line x1="12" y1="17" x2="12" y2="21" />
                                </svg>

                                <span>
                                    Recommended screen width:
                                    <strong> 1024px+</strong>
                                </span>
                            </div>

                            <div className="desktop-required-info__item">
                                <svg
                                    width="17"
                                    height="17"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M3 6h18" />
                                    <path d="M3 12h18" />
                                    <path d="M3 18h18" />
                                </svg>

                                <span>
                                    Laptop or desktop browser recommended
                                </span>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        );
    }

    // ---------------------------------------------------------
    // DESKTOP
    // ---------------------------------------------------------

    return (
        <div className="home-page">

            {/* =================================================
                SIDEBAR
            ================================================= */}

            <aside
                className="reports-sidebar"
                aria-label="Interview Plans"
            >
                <div className="sidebar-header">
                    <div className="sidebar-title-wrapper">
                        <div className="sidebar-title-icon">
                            <svg
                                width="17"
                                height="17"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                <polyline points="14 2 14 8 20 8" />
                                <line x1="16" y1="13" x2="8" y2="13" />
                                <line x1="16" y1="17" x2="8" y2="17" />
                            </svg>
                        </div>

                        <h2>Interview Plans</h2>
                    </div>
                </div>

                <button
                    type="button"
                    className="new-interview-btn"
                    onClick={handleNewInterview}
                >
                    <span className="new-interview-btn__icon">
                        <svg
                            width="17"
                            height="17"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                    </span>

                    New Interview Plan
                </button>

                <div className="sidebar-reports">
                    <div className="sidebar-section-title">
                        <h3>Recent Plans</h3>

                        {reports?.length > 0 && (
                            <span className="report-count">
                                {reports.length}
                            </span>
                        )}
                    </div>

                    {reports?.length > 0 ? (
                        <ul className="reports-list">
                            {reports.map((report) => (
                                <li
                                    key={report._id}
                                    className="report-item"
                                    onClick={() =>
                                        handleOpenReport(report._id)
                                    }
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (
                                            e.key === "Enter" ||
                                            e.key === " "
                                        ) {
                                            handleOpenReport(report._id);
                                        }
                                    }}
                                >
                                    <div className="report-item__icon">
                                        <svg
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                            <polyline points="14 2 14 8 20 8" />
                                            <line
                                                x1="16"
                                                y1="13"
                                                x2="8"
                                                y2="13"
                                            />
                                            <line
                                                x1="16"
                                                y1="17"
                                                x2="8"
                                                y2="17"
                                            />
                                        </svg>
                                    </div>

                                    <div className="report-item__content">
                                        <h4>
                                            {report.title ||
                                                "Untitled Position"}
                                        </h4>

                                        <span>
                                            {report.createdAt
                                                ? new Date(
                                                      report.createdAt
                                                  ).toLocaleDateString()
                                                : "Recently generated"}
                                        </span>
                                    </div>

                                    <svg
                                        className="report-item__arrow"
                                        width="15"
                                        height="15"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <polyline points="9 18 15 12 9 6" />
                                    </svg>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="no-reports">
                            <div className="no-reports__icon">
                                <svg
                                    width="22"
                                    height="22"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                    <polyline points="14 2 14 8 20 8" />
                                </svg>
                            </div>

                            <p>No interview plans yet.</p>

                            <span>
                                Your generated plans will appear here.
                            </span>
                        </div>
                    )}
                </div>
            </aside>

            {/* =================================================
                MAIN CONTENT
            ================================================= */}

            <main className="home-main">

                {/* PAGE HEADER */}

                <header className="page-header">
                    <div className="page-header__eyebrow">
                        <span className="page-header__dot" />
                        AI-Powered Interview Preparation
                    </div>

                    <h1>
                        Create Your Custom{" "}
                        <span className="highlight">
                            Interview Plan
                        </span>
                    </h1>

                    <p>
                        Let our AI analyze the job requirements and your
                        profile to build a winning interview strategy.
                    </p>
                </header>

                {/* INTERVIEW CARD */}

                <div className="interview-card">

                    <div className="interview-card__body">

                        {/* LEFT PANEL */}

                        <div className="panel panel--left">
                            <div className="panel__header">
                                <span className="panel__icon">
                                    <svg
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <rect
                                            x="2"
                                            y="7"
                                            width="20"
                                            height="14"
                                            rx="2"
                                        />
                                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                                    </svg>
                                </span>

                                <h2>Target Job Description</h2>

                                <span className="badge badge--required">
                                    Required
                                </span>
                            </div>

                            <div className="textarea-wrapper">
                                <textarea
                                    value={jobDescription}
                                    onChange={(e) =>
                                        setJobDescription(e.target.value)
                                    }
                                    className="panel__textarea"
                                    placeholder="Paste the full job description here..."
                                    maxLength={5000}
                                />

                                <div className="char-counter">
                                    {jobDescription.length} / 5000 chars
                                </div>
                            </div>
                        </div>

                        {/* DIVIDER */}

                        <div className="panel-divider" />

                        {/* RIGHT PANEL */}

                        <div className="panel panel--right">
                            <div className="panel__header">
                                <span className="panel__icon">
                                    <svg
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                        <circle cx="12" cy="7" r="4" />
                                    </svg>
                                </span>

                                <h2>Your Profile</h2>
                            </div>

                            {/* RESUME */}

                            <div className="upload-section">
                                <label className="section-label">
                                    Upload Resume

                                    <span className="badge badge--best">
                                        Best Results
                                    </span>
                                </label>

                                <label
                                    className="dropzone"
                                    htmlFor="resume"
                                >
                                    <span className="dropzone__icon">
                                        <svg
                                            width="28"
                                            height="28"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <polyline points="16 16 12 12 8 16" />
                                            <line
                                                x1="12"
                                                y1="12"
                                                x2="12"
                                                y2="21"
                                            />
                                            <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                                        </svg>
                                    </span>

                                    <p className="dropzone__title">
                                        {resumeName ||
                                            "Click to upload or drag & drop"}
                                    </p>

                                    <p className="dropzone__subtitle">
                                        PDF or DOCX (Max 3MB)
                                    </p>

                                    <input
                                        ref={resumeInputRef}
                                        hidden
                                        type="file"
                                        id="resume"
                                        name="resume"
                                        accept=".pdf,.docx"
                                        onChange={handleResumeChange}
                                    />
                                </label>
                            </div>

                            {/* AND */}

                            <div className="or-divider">
                                <span>AND</span>
                            </div>

                            {/* SELF DESCRIPTION */}

                            <div className="self-description">
                                <label
                                    className="section-label"
                                    htmlFor="selfDescription"
                                >
                                    Quick Self-Description
                                </label>

                                <div className="textarea-wrapper">
                                    <textarea
                                        value={selfDescription}
                                        onChange={(e) =>
                                            setSelfDescription(
                                                e.target.value
                                            )
                                        }
                                        id="selfDescription"
                                        name="selfDescription"
                                        className="panel__textarea panel__textarea--short"
                                        placeholder="Briefly describe your experience, key skills, and years of experience..."
                                        maxLength={3000}
                                    />

                                    <div className="char-counter">
                                        {selfDescription.length} / 3000 chars
                                    </div>
                                </div>
                            </div>

                            {/* INFO */}

                            <div className="info-box">
                                <span className="info-box__icon">
                                    <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                    >
                                        <circle cx="12" cy="12" r="10" />

                                        <line
                                            x1="12"
                                            y1="8"
                                            x2="12"
                                            y2="12"
                                            stroke="#1a1f27"
                                            strokeWidth="2"
                                        />

                                        <line
                                            x1="12"
                                            y1="16"
                                            x2="12.01"
                                            y2="16"
                                            stroke="#1a1f27"
                                            strokeWidth="2"
                                        />
                                    </svg>
                                </span>

                                <p>
                                    Please provide{" "}
                                    <strong>both</strong> your{" "}
                                    <strong>Resume</strong> and{" "}
                                    <strong>Self Description</strong> to
                                    generate your personalized interview
                                    plan.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* FOOTER */}

                    <div className="interview-card__footer">
                        <span className="footer-info">
                            AI-Powered Strategy Generation • Approx 30s
                        </span>

                        <button
                            type="button"
                            onClick={handleGenerateReport}
                            className="generate-btn"
                            disabled={loading}
                        >
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
                            </svg>

                            Generate My Interview Strategy
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Home;