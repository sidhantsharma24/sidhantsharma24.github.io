import './DunderMifflin.css'
import './MalwareAnalysis.css'
import './Pmanage.css'

 

function Pmanage() {
    return (
        <div className="dm-content">

            <section className="dm-section">

                <span className="dm-section-label">
                    01 / Overview
                </span>

                <h2>Credential Management from the Ground Up.</h2>

                <p>
                    Pmanage is an independent systems programming
                    project focused on developing a lightweight
                    password management utility in C.
                </p>

                <p>
                    Built from scratch, the project implements a
                    credential vault with dynamic memory allocation,
                    structured credential records, binary file
                    persistence and defensive error handling.
                    It serves as a practical exploration of low-level
                    software development and secure application design.
                </p>

                <div className="pm-status">
                    <span className="pm-status-dot" />
                    Currently in development
                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">
                    02 / Technical Implementation
                </span>

                <h2>Under the Hood.</h2>

                <div className="dm-feature-grid">

                    <div className="dm-feature">
                        <h4>Dynamic Memory Management</h4>
                        <p>
                            Dynamically allocated credential arrays
                            using calloc(), realloc() and free(),
                            with automatic capacity expansion and
                            explicit resource lifecycle management.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Custom Data Structures</h4>
                        <p>
                            Custom Entry and Vault structures
                            representing credential records,
                            metadata, timestamps and dynamically
                            managed storage.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Binary Serialization</h4>
                        <p>
                            Persistent storage through binary file
                            serialization and deserialization using
                            fread() and fwrite(), with entry counts
                            stored alongside credential records.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Defensive Programming</h4>
                        <p>
                            Allocation failure handling, integer
                            overflow checks, vault size validation
                            and bounds checking during credential
                            retrieval.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Atomic File Replacement</h4>
                        <p>
                            Temporary file-based saving followed
                            by atomic file replacement using rename(),
                            reducing the risk of corrupting existing
                            vault data during failed write operations.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Modular Program Architecture</h4>
                        <p>
                            Separation of program entry point,
                            vault implementation and public header
                            definitions, compiled using the GNU
                            Compiler Collection on Linux.
                        </p>
                    </div>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">
                    03 / Program Architecture
                </span>

                <h2>The Vault Lifecycle.</h2>

                <p>
                    The application follows an explicit resource
                    lifecycle, from memory initialization and
                    persistent storage loading to credential
                    manipulation, serialization and memory cleanup.
                </p>

                <div className="pm-architecture">

                    <div className="pm-architecture-node">
                        vault_init()
                    </div>

                    <span className="pm-architecture-arrow">↓</span>

                    <div className="pm-architecture-node">
                        vault_load()
                    </div>

                    <span className="pm-architecture-arrow">↓</span>

                    <div className="pm-architecture-node">
                        vault_add() / vault_read()
                    </div>

                    <span className="pm-architecture-arrow">↓</span>

                    <div className="pm-architecture-node">
                        vault_save()
                    </div>

                    <span className="pm-architecture-arrow">↓</span>

                    <div className="pm-architecture-node">
                        vault_free()
                    </div>

                </div>

                <p>
                    The underlying vault API currently supports
                    credential insertion and retrieval. Interactive
                    integration of these operations into the
                    application's main execution flow remains
                    under development.
                </p>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">
                    04 / Development Roadmap
                </span>

                <h2>What's Next.</h2>

                <div className="pm-roadmap">

                    <div className="pm-roadmap-item">
                        <span>01 / PLANNED</span>
                        <h3>Interactive CLI</h3>
                        <p>
                            Implementing an interactive menu for
                            credential creation, retrieval,
                            modification and deletion.
                        </p>
                    </div>

                    <div className="pm-roadmap-item">
                        <span>02 / PLANNED</span>
                        <h3>Cryptographic Protection</h3>
                        <p>
                            Introducing authenticated encryption
                            and password-based key derivation using
                            established cryptographic libraries.
                        </p>
                    </div>

                    <div className="pm-roadmap-item">
                        <span>03 / PLANNED</span>
                        <h3>Portable Vault Format</h3>
                        <p>
                            Designing a versioned, platform-independent
                            storage format instead of directly
                            serializing native C structures.
                        </p>
                    </div>

                    <div className="pm-roadmap-item">
                        <span>04 / PLANNED</span>
                        <h3>Testing & Hardening</h3>
                        <p>
                            Expanding input validation, memory safety
                            testing, sensitive memory handling and
                            application reliability.
                        </p>
                    </div>

                </div>

                <p className="pm-disclaimer">
                    Pmanage is an educational project under active
                    development. The current implementation stores
                    unencrypted binary credential records and is
                    not intended for storing real-world passwords.
                </p>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">
                    05 / Source Code
                </span>

                <h2>Explore the Implementation.</h2>

                <div className="dm-repository">

                    <span className="dm-repository-status">
                        ● IN DEVELOPMENT
                    </span>

                    <h3>Pmanage</h3>

                    <p>
                        A credential management utility built from
                        scratch in C.
                    </p>

                    <a
                        className="ma-report-link"
                        href="https://github.com/sidhantsharma24/Pmanage"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View Source Code on GitHub ↗
                    </a>

                </div>

            </section>

        </div>
    )
}

export default Pmanage