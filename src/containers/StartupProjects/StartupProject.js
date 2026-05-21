import React, {useContext} from "react";
import "./StartupProjects.scss";
import {bigProjects} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function StartupProject() {
  function openUrlInNewTab(url) {
    if (!url) {
      return;
    }
    var win = window.open(url, "_blank");
    win.focus();
  }

  const {isDark} = useContext(StyleContext);
  if (!bigProjects.display) {
    return null;
  }

  // Helper to render official premium Apple and Android store badges or Status Pills
  const renderLinkLabel = name => {
    const lowerName = name.toLowerCase();

    // 1. Google Play Badge
    if (
      lowerName.includes("play store") ||
      lowerName.includes("playstore") ||
      lowerName.includes("google play")
    ) {
      return (
        <div className="store-badge-content">
          <svg
            className="store-badge-svg"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M5,3.27A1.73,1.73 0 0,0 4.7,4.35V19.65A1.73,1.73 0 0,0 5,20.73L13.1,12.6L5,3.27M14.53,11.16L17.84,9.25L5.77,2.37C5.32,2.11 4.79,2.14 4.38,2.44L14.53,11.16M14.53,14L4.38,22.68C4.79,22.97 5.32,23 5.77,22.74L17.84,15.86L14.53,14M15.45,12.05L19.5,14.34C20.15,14.71 20.55,15.43 20.55,16.2V8C20.55,8.78 20.15,9.49 19.5,9.86L15.45,12.05Z" />
          </svg>
          <div className="badge-text-container">
            <span className="badge-top-text">GET IT ON</span>
            <span className="badge-main-text">Google Play</span>
          </div>
        </div>
      );
    }

    // 2. Apple App Store Badge
    if (
      lowerName.includes("app store") ||
      lowerName.includes("appstore") ||
      lowerName.includes("apple store")
    ) {
      return (
        <div className="store-badge-content">
          <svg
            className="store-badge-svg"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.1,16.67C20.08,16.74 19.67,18.11 18.71,19.5M15.97,4.17C16.63,3.37 17.07,2.28 16.95,1C16,1.04 14.9,1.6 14.24,2.38C13.68,3.04 13.19,4.14 13.34,5.39C14.39,5.47 15.4,4.88 15.97,4.17Z" />
          </svg>
          <div className="badge-text-container">
            <span className="badge-top-text">Download on the</span>
            <span className="badge-main-text">App Store</span>
          </div>
        </div>
      );
    }

    // 3. Ongoing / In-Development Engineering Status Badge
    if (
      lowerName.includes("in progress") ||
      lowerName.includes("development") ||
      lowerName.includes("coming soon")
    ) {
      return (
        <div className="development-badge-content">
          <span className="pulse-indicator"></span>
          <span className="dev-text">{name}</span>
        </div>
      );
    }

    // Standard plain text fallback (e.g. "Visit Website" or "Watch Demo Video")
    return <span className="default-tag-text">{name}</span>;
  };

  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main" id="projects">
        <div>
          <h1 className="skills-heading">{bigProjects.title}</h1>
          <p
            className={
              isDark
                ? "dark-mode project-subtitle"
                : "subTitle project-subtitle"
            }
          >
            {bigProjects.subtitle}
          </p>

          <div className="projects-container">
            {bigProjects.projects.map((project, i) => {
              // Row 1 elements: Clickable website references or demo video buttons
              const primaryRowLinks = project.footerLink
                ? project.footerLink.filter(
                    link =>
                      !link.name.toLowerCase().includes("store") &&
                      !link.name.toLowerCase().includes("play") &&
                      !link.name.toLowerCase().includes("progress") &&
                      !link.name.toLowerCase().includes("development") &&
                      !link.name.toLowerCase().includes("soon")
                  )
                : [];

              // Row 2 elements: Mobile Application Badges OR Status Info Badges (In progress)
              const secondaryRowLinks = project.footerLink
                ? project.footerLink.filter(
                    link =>
                      link.name.toLowerCase().includes("store") ||
                      link.name.toLowerCase().includes("play") ||
                      link.name.toLowerCase().includes("progress") ||
                      link.name.toLowerCase().includes("development") ||
                      link.name.toLowerCase().includes("soon")
                  )
                : [];

              return (
                <div
                  key={i}
                  className={
                    isDark
                      ? "dark-mode project-card project-card-dark"
                      : "project-card project-card-light"
                  }
                >
                  {project.image ? (
                    <div className="project-image">
                      <img
                        src={project.image}
                        alt={project.projectName}
                        className="card-image"
                      />
                    </div>
                  ) : null}
                  <div className="project-detail">
                    <h5
                      className={isDark ? "dark-mode card-title" : "card-title"}
                    >
                      {project.projectName}
                    </h5>
                    <p
                      className={
                        isDark ? "dark-mode card-subtitle" : "card-subtitle"
                      }
                    >
                      {project.projectDesc}
                    </p>

                    {project.footerLink ? (
                      <div className="project-card-footer-grid">
                        {/* Row 1: Interactive buttons like Visit Website / Watch Demo Video */}
                        {primaryRowLinks.length > 0 && (
                          <div className="project-row-primary">
                            {primaryRowLinks.map((link, idx) => (
                              <span
                                key={`web-${idx}`}
                                className={
                                  isDark
                                    ? "dark-mode project-tag web-tag"
                                    : "project-tag web-tag"
                                }
                                onClick={() => openUrlInNewTab(link.url)}
                              >
                                {renderLinkLabel(link.name)}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Row 2: Apple App Store, Google Play Store OR In Progress Badge */}
                        {secondaryRowLinks.length > 0 && (
                          <div className="project-row-secondary">
                            {secondaryRowLinks.map((link, idx) => {
                              const isDevBadge =
                                link.name.toLowerCase().includes("progress") ||
                                link.name
                                  .toLowerCase()
                                  .includes("development") ||
                                link.name.toLowerCase().includes("soon");

                              return (
                                <span
                                  key={`status-${idx}`}
                                  className={
                                    isDark
                                      ? `dark-mode project-tag ${
                                          isDevBadge
                                            ? "dev-status-tag"
                                            : "store-badge-btn"
                                        }`
                                      : `project-tag ${
                                          isDevBadge
                                            ? "dev-status-tag"
                                            : "store-badge-btn"
                                        }`
                                  }
                                  onClick={() =>
                                    link.url && openUrlInNewTab(link.url)
                                  }
                                >
                                  {renderLinkLabel(link.name)}
                                </span>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Fade>
  );
}
