import React from "react";
import { NavLink } from "react-router-dom";

interface MainLayoutProps {
    children: React.ReactNode;
}

function MainLayout({ children }: MainLayoutProps) {
    return (
        <>
            {/* Top blue ribbon – same as before */}
            <header className="top-wing">
                <span className="page-title">bluesBoy's Closet</span>
            </header>

            <div className="wrapper">
                <aside className="sidebar">
                    <div className="sidebar-inner">
                        <div className="sidebar-section">
                            <div className="sidebar-title">Socials</div>
                            <button className="sidebar-toggle">
                                Active Chats
                                <span className="sidebar-chevron">▾</span>
                            </button>
                            {/* Later: dropdown list of chats */}
                        </div>

                        <div className="sidebar-section">
                            <div className="sidebar-title">Community</div>
                            <button className="sidebar-toggle">
                                Lookbooks
                                <span className="sidebar-chevron">▾</span>
                            </button>
                            <button className="sidebar-toggle">
                                Magazine
                                <span className="sidebar-chevron">▾</span>
                            </button>
                            <button className="sidebar-toggle">
                                Blogs
                                <span className="sidebar-chevron">▾</span>
                            </button>
                        </div>
                    </div>
                </aside>

                {/* Main content area – same class as before */}
                <main className="main-content">
                    {/* New metallic white nav bar attached to top of main-content */}
                    <nav className="main-nav">
                        <div className="nav-left">
                            <NavLink
                                to="/"
                                className={({ isActive }) =>
                                    isActive ? "nav-tab nav-tab-active" : "nav-tab"
                                }
                            >
                                Feed
                            </NavLink>

                            <NavLink
                                to="/vendor-space"
                                className={({ isActive }) =>
                                    isActive ? "nav-tab nav-tab-active" : "nav-tab"
                                }
                            >
                                VendorSpace
                            </NavLink>


                        </div>

                        <div className="nav-right">
                            <input className="nav-search" placeholder="Search & sort..." />
                        </div>
                    </nav>

                    {/* Everything specific to a page goes here */}
                    <div className="main-inner">{children}</div>
                </main>
            </div>
        </>
    );
}

export default MainLayout;
