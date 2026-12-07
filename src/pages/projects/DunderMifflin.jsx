import './DunderMifflin.css'
import networkArchitecture from '../../assets/projects/dm-arch.png'
import emailArchitecture from '../../assets/projects/email-arch.png'
import securityArchitecture from '../../assets/projects/security-arch.png'
import hybridArchitecture from '../../assets/projects/hybrid.png'
import scottInbox from '../../assets/projects/scott-inbox.png'
import darrylInbox from '../../assets/projects/darryl-inbox.png'
import reconnaissanceDetection from '../../assets/projects/reconn-detection.png'
import ImageLightbox from '../../components/ImageLightbox.jsx'
import michaelLogin from '../../assets/projects/michael-login.webm'

function DunderMifflin() {
    return (
        <div className="dm-content">

            <section className="dm-section">

                <span className="dm-section-label">
                    01 / Overview
                </span>

                <h2>From Fiction to Infrastructure.</h2>

                <p>
                    Inspired by the fictional paper company from
                    The Office, Dunder Mifflin is an ongoing
                    independent project focused on designing,
                    deploying and administering a simulated
                    enterprise IT environment from scratch.
                </p>

                <p>
                    The project brings together enterprise
                    networking, Windows and Linux administration,
                    identity and access management, corporate
                    email services, security monitoring and
                    detection engineering within a virtualized
                    environment.
                </p>

                <p>
                    Originally designed as an on-premises
                    infrastructure, the environment has since
                    evolved into a hybrid identity architecture
                    through the integration of Active Directory
                    Domain Services with Microsoft Entra ID.
                </p>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">
                    02 / Infrastructure & Networking
                </span>

                <h2>Building the Enterprise Environment.</h2>

                <p>
                    The infrastructure is hosted on a Lenovo ThinkPad
                    running Ubuntu, using QEMU/KVM and libvirt to
                    provision and manage Windows and Linux virtual
                    machines.
                </p>

                <p>
                    A dedicated pfSense firewall separates the corporate
                    network from the upstream network, providing routing,
                    network address translation, DHCP services and
                    centralized network access control.
                </p>

                <figure className="dm-figure">

                    <img
                        src={networkArchitecture}
                        alt="Dunder Mifflin enterprise network topology"
                        loading="lazy"
                    />

                    <figcaption>
                        Original on-premises network architecture
                        of the Dunder Mifflin enterprise environment.
                    </figcaption>

                </figure>

                <h3>Infrastructure Design</h3>

                <div className="dm-feature-grid">

                    <div className="dm-feature">
                        <h4>Virtualization</h4>
                        <p>
                            QEMU/KVM, libvirt and virt-manager for
                            virtual machine provisioning, resource
                            allocation and network configuration.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Networking</h4>
                        <p>
                            A dedicated corporate subnet with pfSense
                            providing routing, NAT, DHCP and firewall
                            services.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Enterprise Servers</h4>
                        <p>
                            Dedicated Windows and Linux servers for
                            directory services, corporate email,
                            security monitoring and identity synchronization.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Employee Workstations</h4>
                        <p>
                            Domain-joined Windows endpoints representing
                            employee workstations, centrally administered
                            through Active Directory and Group Policy.
                        </p>
                    </div>

                </div>

            </section>

            <section className="dm-section">

                <span className="dm-section-label">
                    03 / Enterprise Identity & Administration
                </span>

                <h2>Managing a Corporate Directory.</h2>

                <p>
                    Windows Server 2025 serves as the foundation of
                    the corporate identity infrastructure through
                    Active Directory Domain Services (AD DS), providing
                    centralized authentication, authorization and
                    administration of domain resources.
                </p>

                <p>
                    The directory reflects the organizational structure
                    of Dunder Mifflin's Scranton branch, with employee
                    accounts, departmental organizational units,
                    security groups, workstations and servers.
                </p>

                <div className="dm-domain-banner">
                    <span>ACTIVE DIRECTORY DOMAIN</span>
                    <code>ad.dundermifflin.test</code>
                </div>

                <div className="dm-capabilities">

                    <div className="dm-capability">
                        <span className="dm-capability-number">01</span>

                        <div>
                            <h3>Identity & Access Management</h3>
                            <p>
                                Administration of employee identities,
                                departmental organizational units,
                                security groups and service accounts,
                                with group-based access to corporate
                                resources.
                            </p>
                        </div>
                    </div>

                    <div className="dm-capability">
                        <span className="dm-capability-number">02</span>

                        <div>
                            <h3>Group Policy Management</h3>
                            <p>
                                Centralized workstation configuration,
                                software deployment, trusted certificate
                                distribution and corporate desktop
                                customization through Group Policy Objects.
                            </p>
                        </div>
                    </div>

                    <div className="dm-capability">
                        <span className="dm-capability-number">03</span>

                        <div>
                            <h3>Corporate Resource Management</h3>
                            <p>
                                Configuration of SMB file shares,
                                departmental access permissions and
                                internal DNS services to support
                                enterprise operations.
                            </p>
                        </div>
                    </div>

                    <div className="dm-capability">
                        <span className="dm-capability-number">04</span>

                        <div>
                            <h3>Endpoint Administration</h3>
                            <p>
                                Domain integration of Windows 11
                                workstations and centralized deployment
                                of security monitoring tools, including
                                Sysmon and Wazuh agents.
                            </p>
                        </div>
                    </div>

                </div>

            </section>
            <section className="dm-section">

                <span className="dm-section-label">
                    04 / Corporate Email Infrastructure
                </span>

                <h2>Connecting the Scranton Branch.</h2>

                <p>
                    A dedicated Ubuntu Server hosts the internal
                    corporate email infrastructure using Postfix
                    and Dovecot, integrated with Active Directory
                    through LDAP.
                </p>

                <p>
                    Employees authenticate using their existing
                    directory credentials, eliminating the need
                    to maintain separate email user accounts.
                    Email communication is secured through TLS
                    and an internal certificate authority.
                </p>

                <div className="dm-domain-banner">
                    <span>CORPORATE EMAIL DOMAIN</span>
                    <code>@dundermifflin.test</code>
                </div>

                <figure className="dm-figure">

                    <img
                        src={emailArchitecture}
                        alt="Postfix and Dovecot email architecture integrated with Active Directory"
                        loading="lazy"
                    />

                    <figcaption>
                        Corporate email architecture integrating
                        Postfix, Dovecot and Active Directory.
                    </figcaption>

                </figure>

                <h3>Core Email Services</h3>

                <div className="dm-feature-grid">

                    <div className="dm-feature">
                        <h4>Postfix</h4>
                        <p>
                            SMTP submission, LDAP-based recipient
                            lookups, message routing and distribution
                            list expansion.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Dovecot</h4>
                        <p>
                            LDAP authentication, IMAP access,
                            LMTP delivery and virtual mailbox
                            management.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Secure Communication</h4>
                        <p>
                            TLS-encrypted email communication
                            and centralized distribution of
                            internal CA certificates through
                            Group Policy.
                        </p>
                    </div>

                    <div className="dm-feature">
                        <h4>Mozilla Thunderbird</h4>
                        <p>
                            Corporate email client providing
                            employees with access to their
                            individual mailboxes using their
                            domain credentials.
                        </p>
                    </div>

                </div>

                <div className="dm-scenario">

                    <span className="dm-scenario-label">
                        FUNCTIONAL DEMONSTRATION / 01
                    </span>

                    <h3>What happens in Jamaica...</h3>

                    <p>
                        Inspired by an episode of The Office,
                        Michael Scott sends a vacation photograph
                        to the packaging department's distribution
                        address.
                    </p>

                    <p>
                        Postfix expands the distribution address
                        into individual employee recipients,
                        delivering the message to their respective
                        virtual mailboxes while preserving the
                        original recipient header.
                    </p>

                    <div className="dm-mail-flow">

                        <code>mscott@dundermifflin.test</code>

                        <span>↓</span>

                        <code>packaging@dundermifflin.test</code>

                        <span>↓</span>

                        <div className="dm-mail-recipients">
                            <code>Darryl</code>
                            <code>Roy</code>
                            <code>Madge</code>
                        </div>

                    </div>

                    <div className="dm-media-grid">

                        <ImageLightbox
                            src={scottInbox}
                            alt="Michael Scott's Thunderbird email interface"
                            caption="Michael Scott — Sender"
                        />

                        <ImageLightbox
                            src={darrylInbox}
                            alt="Darryl Philbin receiving the distribution email"
                            caption="Darryl Philbin — Recipient"
                        />

                    </div>

                    <p className="dm-caption">
                        End-to-end validation of SMTP submission,
                        distribution list expansion, virtual mailbox
                        delivery and IMAP retrieval.
                    </p>

                </div>

            </section>

            <section className="dm-section">

    <span className="dm-section-label">
        05 / Security Monitoring & Detection Engineering
    </span>

    <h2>Building Security Visibility.</h2>

    <p>
        A centralized security monitoring infrastructure
        was implemented using Wazuh and Microsoft Sysmon
        to collect, analyze and correlate security events
        across the corporate environment.
    </p>

    <p>
        Windows workstations, the domain controller
        and the Linux mail server were enrolled into
        the monitoring infrastructure, providing
        visibility across multiple operating systems
        and enterprise services.
    </p>
    <figure className="dm-figure">

        <img
            src={securityArchitecture}
            alt="Centralized security monitoring architecture using Wazuh and Sysmon"
            loading="lazy"
        />

        <figcaption>
            Centralized security monitoring and
            endpoint telemetry architecture.
        </figcaption>

    </figure>
    <div className="dm-feature-grid">

        <div className="dm-feature">
            <h4>Centralized SIEM</h4>
            <p>
                Wazuh all-in-one deployment on a
                dedicated Ubuntu Server for centralized
                log collection, analysis and alerting.
            </p>
        </div>

        <div className="dm-feature">
            <h4>Endpoint Telemetry</h4>
            <p>
                Microsoft Sysmon for enhanced Windows
                process creation and system activity
                monitoring.
            </p>
        </div>

        <div className="dm-feature">
            <h4>Automated Deployment</h4>
            <p>
                Centralized deployment of endpoint
                monitoring agents and Sysmon through
                Active Directory Group Policy.
            </p>
        </div>

        <div className="dm-feature">
            <h4>Detection Engineering</h4>
            <p>
                Custom Wazuh XML rules for identifying
                and correlating potentially suspicious
                endpoint activity.
            </p>
        </div>

    </div>

    <div className="dm-scenario">

        <span className="dm-scenario-label">
            FUNCTIONAL DEMONSTRATION / 02
        </span>

        <h3>Detecting Endpoint Reconnaissance.</h3>

        <p>
            A controlled reconnaissance scenario was
            conducted on a domain-joined Windows
            workstation to validate the detection
            capabilities of the monitoring infrastructure.
        </p>

        <p>
            Custom Wazuh rules identify the execution
            of common system discovery utilities and
            correlate repeated activity originating
            from the same parent process within a
            defined time window.
        </p>

        <div className="dm-detection-flow">

            <div className="dm-detection-stage">
                <span>01 / ACTIVITY</span>
                <h4>Endpoint Discovery</h4>
                <p>Windows discovery utilities</p>
            </div>

            <span className="dm-flow-arrow">↓</span>

            <div className="dm-detection-stage">
                <span>02 / TELEMETRY</span>
                <h4>Microsoft Sysmon</h4>
                <p>Event ID 1 — Process Creation</p>
            </div>

            <span className="dm-flow-arrow">↓</span>

            <div className="dm-detection-stage">
                <span>03 / DETECTION</span>
                <h4>Wazuh Rule 100100</h4>
                <p>Individual discovery activity</p>
            </div>

            <span className="dm-flow-arrow">↓</span>

            <div className="dm-detection-stage dm-detection-alert">
                <span>04 / CORRELATION</span>
                <h4>Wazuh Rule 100101</h4>
                <p>Rapid endpoint reconnaissance detected</p>
            </div>

        </div>

        <div className="dm-detection-metrics">

            <div>
                <strong>4</strong>
                <span>Correlation frequency</span>
            </div>

            <div>
                <strong>60s</strong>
                <span>Correlation window</span>
            </div>

            <div>
                <strong>8</strong>
                <span>Correlated alert level</span>
            </div>

        </div>

        <figure className="dm-figure">

            <img
                src={reconnaissanceDetection}
                alt="Wazuh dashboard displaying a correlated endpoint reconnaissance alert"
                loading="lazy"
            />

        </figure>

        <p className="dm-caption">
            Successful generation of a correlated
            reconnaissance alert on DM-DESK01 using
            Sysmon process creation telemetry and
            custom Wazuh detection rules.
        </p>

    </div>

</section>

        <section className="dm-section">

    <span className="dm-section-label">
        06 / Microsoft Entra & Hybrid Identity
    </span>

    <h2>Bridging On-Premises and Cloud Identity.</h2>

    <p>
        To extend the existing on-premises identity
        infrastructure, Microsoft Entra ID was integrated
        with Active Directory Domain Services through
        Microsoft Entra Connect Sync.
    </p>

    <p>
        A dedicated Windows Server 2025 instance,
        DM-SYNC01, was deployed to synchronize selected
        employee identities and directory attributes
        with the cloud-based identity platform.
    </p>

    <p>
        This integration allows synchronized employees
        to authenticate to Microsoft cloud services
        using their corporate identities while retaining
        on-premises Active Directory as the source
        of authority for synchronized identity attributes.
    </p>

    <ImageLightbox
        src={hybridArchitecture}
        alt="Hybrid identity architecture integrating Active Directory with Microsoft Entra ID through Entra Connect Sync"
        caption="Hybrid identity architecture connecting on-premises Active Directory with Microsoft Entra ID."
    />

    <h3>Hybrid Identity Implementation</h3>

    <div className="dm-feature-grid">

        <div className="dm-feature">
            <h4>Microsoft Entra ID</h4>
            <p>
                Configuration and administration of a
                dedicated cloud identity tenant representing
                the Dunder Mifflin organization.
            </p>
        </div>

        <div className="dm-feature">
            <h4>Directory Synchronization</h4>
            <p>
                Deployment of Microsoft Entra Connect
                Sync on a dedicated domain-joined
                Windows Server.
            </p>
        </div>

        <div className="dm-feature">
            <h4>Scoped Synchronization</h4>
            <p>
                Controlled synchronization of selected
                employee identities through a dedicated
                pilot security group.
            </p>
        </div>

        <div className="dm-feature">
            <h4>Cloud Authentication & MFA</h4>
            <p>
                Validation of cloud authentication using
                synchronized employee accounts and
                enrollment in Microsoft Authenticator.
            </p>
        </div>

    </div>

    <h3>Identity Namespace</h3>

    <div className="dm-identity-grid">

        <div className="dm-identity-item">
            <span>ON-PREMISES DIRECTORY</span>
            <code>ad.dundermifflin.test</code>
        </div>

        <div className="dm-identity-item">
            <span>MICROSOFT ENTRA TENANT</span>
            <code>dundermifflin2.onmicrosoft.com</code>
        </div>

        <div className="dm-identity-item">
            <span>CORPORATE EMAIL DOMAIN</span>
            <code>dundermifflin.test</code>
        </div>

    </div>

    <div className="dm-scenario">

        <span className="dm-scenario-label">
            FUNCTIONAL DEMONSTRATION / 03
        </span>

        <h3>From Scranton to the Cloud.</h3>

        <p>
            Synchronized employee accounts were used
            to authenticate to Microsoft cloud services,
            validating the hybrid identity integration.
        </p>

        <p>
            Employee display names, job titles and
            organizational attributes configured in
            Active Directory are reflected in their
            corresponding cloud identities.
        </p>

        <figure className="dm-figure">

            <video
                controls
                preload="none"
                playsInline
            >
                <source
                    src={michaelLogin}
                    type="video/webm"
                />

                Your browser does not support video playback.

            </video>

            <figcaption>
                Michael Scott authenticating to Microsoft
                cloud services using his synchronized
                corporate identity.
            </figcaption>

        </figure>

        <p className="dm-caption">
            Demonstration of successful cloud authentication
            using synchronized on-premises employee identities.
        </p>

    </div>

</section>

<section className="dm-section dm-documentation">

    <span className="dm-section-label">
        08 / Project Documentation
    </span>

    <h2>Explore the Implementation.</h2>

    <p>
        Detailed architecture diagrams, configuration
        examples, deployment procedures, detection rules
        and technical documentation will be maintained
        in a dedicated GitHub repository.
    </p>

    <div className="dm-repository">

        <span className="dm-repository-status">
            ● DOCUMENTATION IN PROGRESS
        </span>

        <h3>dunder-mifflin-enterprise-lab</h3>

        <p>
            Enterprise infrastructure, system administration,
            security monitoring and hybrid identity.
        </p>

        <span className="dm-repository-pending">
            GitHub repository — coming soon
        </span>

    </div>

</section>

        </div>
    )
}

export default DunderMifflin