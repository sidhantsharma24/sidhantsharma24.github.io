import './DunderMifflin.css'
import './MalwareAnalysis.css'
import './RSA.css'

function RSA() {
    return (
        <div className="dm-content">

            <section className="dm-section">

                <span className="dm-section-label">
                    01 / Overview
                </span>

                <h2>From Mathematics to Implementation.</h2>

                <p>
                    An independent implementation of RSA key-pair
                    generation in C, developed to explore the
                    mathematical foundations of asymmetric
                    cryptography and their practical application
                    in software.
                </p>

                <p>
                    The project combines arbitrary-precision
                    arithmetic, cryptographic key generation,
                    standardized key serialization and
                    cross-platform software development.
                </p>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">
                    02 / Mathematical Foundations
                </span>

                <h2>The Mathematics Behind RSA.</h2>

                <p>
                    RSA relies on number theory and modular
                    arithmetic to establish a mathematical
                    relationship between public and private keys.
                </p>

                <div className="rsa-equations">

                    <div className="rsa-equation">
                        <span>01 / MODULUS</span>
                        <h3>n = p × q</h3>
                        <p>Product of two large prime numbers.</p>
                    </div>

                    <div className="rsa-equation">
                        <span>02 / EULER'S TOTIENT</span>
                        <h3>φ(n) = (p − 1)(q − 1)</h3>
                        <p>Totient of the RSA modulus.</p>
                    </div>

                    <div className="rsa-equation">
                        <span>03 / PUBLIC EXPONENT</span>
                        <h3>gcd(e, φ(n)) = 1</h3>
                        <p>
                            Public exponent coprime with
                            the totient.
                        </p>
                    </div>

                    <div className="rsa-equation">
                        <span>04 / PRIVATE EXPONENT</span>
                        <h3>d ≡ e⁻¹ mod φ(n)</h3>
                        <p>
                            Modular multiplicative inverse
                            of the public exponent.
                        </p>
                    </div>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">
                    03 / Technical Implementation
                </span>

                <h2>Engineering the Key Generator.</h2>

                <div className="dm-feature-grid">

                    <div className="dm-feature">
                        <h4>Arbitrary-Precision Arithmetic</h4>
                        <p>
                            GMP and MPIR libraries for performing
                            mathematical operations on integers
                            exceeding native C data type limits.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>RSA Key Generation</h4>
                        <p>
                            Configurable key sizes and computation
                            of the mathematical parameters
                            required for RSA public and private keys.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Chinese Remainder Theorem</h4>
                        <p>
                            Computation of CRT parameters to
                            support optimized RSA private-key
                            operations.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Key Serialization</h4>
                        <p>
                            Export of generated RSA key pairs
                            using PKCS#1 PEM formatting and
                            OpenSSL library integration.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Private Key Protection</h4>
                        <p>
                            Exploration of passphrase-protected
                            private key export using AES-256-CBC
                            encryption through OpenSSL.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Cross-Platform Build Automation</h4>
                        <p>
                            GNU Make build configurations for
                            Linux and Windows, with external
                            library and dependency management.
                        </p>
                    </div>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">
                    04 / Application Demonstration
                </span>

                <h2>Generating an RSA Key Pair.</h2>

                <div className="rsa-terminal">

                    <div className="rsa-terminal-header">
                        <span className="rsa-terminal-dot" />
                        <span>RSA Key Generator — Terminal</span>
                    </div>

                    <pre>
                    {`$ ./build/rsa_program
                    Enter key size (bits): 2048

                    [+] Generating 2048-bit RSA keypair...
                    [+] Exporting keys...
                    [+] RSA key validated successfully.
                    [+] Public key exported to output/public.pem
                    [+] Private key exported to output/private.pem
                    [+] RSA keypair generation complete.

                    $ openssl rsa -in output/private.pem -check -noout
                    Enter pass phrase for output/private.pem:
                    RSA key ok`}
                    </pre>

                </div>

                <div className="rsa-output-grid">

                    <div className="rsa-output">
                        <span>PUBLIC KEY</span>
                        <h3>public.pem</h3>
                        <p>PKCS#1 PEM-encoded RSA public key.</p>
                    </div>

                    <div className="rsa-output">
                        <span>PRIVATE KEY</span>
                        <h3>private.pem</h3>
                        <p>
                            PEM-encoded RSA private key with
                            passphrase-based encryption.
                        </p>
                    </div>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">
                    05 / Security Considerations
                </span>

                <h2>Implementation as a Learning Exercise.</h2>

                <p>
                    This project was developed to understand
                    cryptographic algorithms at the implementation
                    level, rather than to replace established
                    cryptographic libraries.
                </p>

                <p>
                    Future improvements include stronger
                    passphrase handling, removal of obsolete
                    key-size options, comprehensive testing
                    and independent security review.
                </p>

                <div className="rsa-disclaimer">
                    This is an educational implementation and
                    should not be used in production environments
                    or to generate keys for sensitive applications.
                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">
                    06 / Source Code
                </span>

                <h2>Explore the Implementation.</h2>

                <div className="dm-repository">

                    <span className="dm-repository-status">
                        ● PUBLIC REPOSITORY
                    </span>

                    <h3>RSA Key Generator</h3>

                    <p>
                        C · GMP · MPIR · OpenSSL · GNU Make
                    </p>

                    <a
                        className="ma-report-link"
                        href="https://github.com/sidhantsharma24/RSA"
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

export default RSA