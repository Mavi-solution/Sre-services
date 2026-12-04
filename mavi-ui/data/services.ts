// In-depth content for every MaVi service. Each entry powers its own page at #services/<slug>.

export interface ServiceCapability {
  icon: string;
  title: string;
  desc: string;
}

export interface ServiceStep {
  title: string;
  desc: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceInfo {
  slug: string;
  title: string;
  short: string; // one-liner for cards
  tagline: string; // headline on the detail page
  icon: string; // Font Awesome icon name (without "fa-solid")
  color: 'blue' | 'green';
  featured?: boolean;
  overview: string[];
  highlights: { value: string; label: string }[];
  idealFor: string[];
  capabilities: ServiceCapability[];
  process: ServiceStep[];
  benefits: string[];
  tools: string[];
  faqs: ServiceFaq[];
}

export const services: ServiceInfo[] = [
  {
    slug: 'offshore-development-center',
    title: 'Offshore Development Center',
    short:
      'Your own dedicated engineering and SRE team, run by MaVi, that covers your sunset hours and works as an extension of your company.',
    tagline: 'Your dedicated team that keeps working after your sun sets',
    icon: 'fa-building-user',
    color: 'blue',
    featured: true,
    overview: [
      'Our Offshore Development Center (ODC) model gives you a dedicated team of engineers and site reliability experts who work as an extension of your in-house department. We handle recruitment, infrastructure, HR and day-to-day management. You keep full control of the roadmap and priorities.',
      'Because our team works from a different time zone, your systems are watched and your backlog keeps moving while your own team is offline. When your team signs off for the evening, ours picks up: monitoring, on-call, deployments and development continue through your "sunset hours", and a clear handover is waiting for you in the morning.',
    ],
    highlights: [
      { value: '24/7', label: 'Follow-the-sun coverage' },
      { value: 'Dedicated', label: 'Engineers who know your systems' },
      { value: 'Flexible', label: 'Scale the team up or down' },
      { value: 'Full control', label: 'You own the roadmap' },
    ],
    idealFor: [
      'Companies whose systems must stay up outside office hours',
      'Teams that need to grow engineering capacity quickly',
      'Startups that want senior SRE skills without hiring a full team',
      'Businesses moving operations to a cost-effective offshore model',
    ],
    capabilities: [
      {
        icon: 'fa-moon',
        title: 'Sunset-Hours Coverage',
        desc: 'Our team takes over when yours goes offline: monitoring, alert triage, incident response and scheduled maintenance run through your night.',
      },
      {
        icon: 'fa-shield-halved',
        title: 'SRE & DevOps Engineers',
        desc: 'Reliability engineers who own on-call, SLOs, runbooks, CI/CD and infrastructure as code for your platform.',
      },
      {
        icon: 'fa-code',
        title: 'Full-Stack Development',
        desc: 'Front-end, back-end and API developers who work in your sprints, your repositories and your coding standards.',
      },
      {
        icon: 'fa-vial-circle-check',
        title: 'QA & Test Automation',
        desc: 'Manual and automated testing so every release is checked before it reaches your customers.',
      },
      {
        icon: 'fa-headset',
        title: 'L1–L3 Support Desk',
        desc: 'Ticket handling and technical support for your customers and internal users, with clear escalation paths.',
      },
      {
        icon: 'fa-user-tie',
        title: 'Dedicated Delivery Manager',
        desc: 'One point of contact who runs the team, reports progress and makes sure handovers between time zones are smooth.',
      },
    ],
    process: [
      {
        title: 'Discover',
        desc: 'We learn your product, stack, support hours and goals, and agree the skills, team size and ways of working.',
      },
      {
        title: 'Build Your Team',
        desc: 'We recruit and assign dedicated engineers who match your stack, with working hours planned around your time zone.',
      },
      {
        title: 'Onboard & Integrate',
        desc: 'The team joins your tools, chat, ticketing and on-call rota, and documents runbooks and handover routines.',
      },
      {
        title: 'Deliver & Scale',
        desc: 'Daily handovers, weekly reports and monthly reviews. The team grows or shrinks as your needs change.',
      },
    ],
    benefits: [
      'Round-the-clock cover without paying for night shifts at home',
      'Lower operating costs than hiring locally',
      'Faster scaling of development and support capacity',
      'Access to experienced SRE and engineering talent',
      'Less burnout for your in-house team',
      'Full transparency: your tools, your repositories, your data',
    ],
    tools: ['Jira', 'Slack', 'Microsoft Teams', 'GitHub', 'GitLab', 'PagerDuty', 'Opsgenie', 'Confluence', 'Kanvo'],
    faqs: [
      {
        q: 'What are "sunset hours"?',
        a: 'The hours when your own team is offline: evenings, nights, weekends and holidays. Our offshore team covers those hours so issues are handled straight away instead of waiting until the next morning.',
      },
      {
        q: 'Will the engineers work only on our project?',
        a: 'Yes. In the dedicated model, your engineers work only for you and become experts in your systems. Shared SRE pods are also available for smaller needs.',
      },
      {
        q: 'How quickly can a team start?',
        a: 'It depends on team size and skills. We agree a start plan in the discovery stage, and coverage can begin with a small core team while the rest are onboarded.',
      },
      {
        q: 'Who owns the code and data?',
        a: 'You do. The team works in your repositories, cloud accounts and tools, under your security policies and NDAs.',
      },
    ],
  },
  {
    slug: 'sre-as-a-service',
    title: 'SRE as a Service',
    short:
      'Proactive incident management, 24/7 on-call response and deep root cause analysis to keep your systems stable.',
    tagline: 'Reliability engineering, delivered as a service',
    icon: 'fa-server',
    color: 'blue',
    overview: [
      'SRE as a Service gives you a complete site reliability function without building one from scratch. We combine engineering discipline with operational experience: we respond to incidents, and then we fix the causes so they don\'t come back.',
      'We work with you to define what "reliable" means for your customers, set Service Level Objectives (SLOs) and error budgets, and use them to balance new features against stability.',
    ],
    highlights: [
      { value: '24/7', label: 'Incident response & on-call' },
      { value: 'SLOs', label: 'Defined with your business' },
      { value: 'RCA', label: 'For every major incident' },
      { value: 'Runbooks', label: 'For repeatable fixes' },
    ],
    idealFor: [
      'Platforms where downtime directly costs revenue',
      'Teams whose developers are stuck firefighting',
      'Companies preparing for growth or a big launch',
      'Businesses without a dedicated SRE team',
    ],
    capabilities: [
      { icon: 'fa-bell', title: 'Incident Response', desc: 'A structured on-call rota with clear severity levels, escalation paths and communication templates.' },
      { icon: 'fa-magnifying-glass', title: 'Root Cause Analysis', desc: 'Blameless post-incident reviews that find the real cause and track the fixes to completion.' },
      { icon: 'fa-bullseye', title: 'SLOs & Error Budgets', desc: 'Measurable reliability targets tied to user experience, with dashboards everyone can understand.' },
      { icon: 'fa-book', title: 'Runbooks & Automation', desc: 'Documented, tested responses for common issues, and automation that fixes them without a human.' },
      { icon: 'fa-chart-pie', title: 'Reliability Reporting', desc: 'Monthly reports on availability, incidents, trends and recommended improvements.' },
      { icon: 'fa-hammer', title: 'Toil Reduction', desc: 'We find repetitive manual work and automate it, so your engineers can build product.' },
    ],
    process: [
      { title: 'Assess', desc: 'Review architecture, alerts, past incidents and current on-call practices.' },
      { title: 'Define', desc: 'Agree SLOs, severity levels, escalation paths and reporting.' },
      { title: 'Operate', desc: 'Take over on-call and incident response alongside your team.' },
      { title: 'Improve', desc: 'Run post-incident reviews and deliver a steady stream of reliability fixes.' },
    ],
    benefits: [
      'More uptime and fewer customer-facing incidents',
      'Faster recovery when things do go wrong',
      'Reliability decisions based on data, not guesswork',
      'Developers freed from constant firefighting',
    ],
    tools: ['Prometheus', 'Grafana', 'PagerDuty', 'Opsgenie', 'Datadog', 'Kubernetes', 'Terraform', 'Statuspage'],
    faqs: [
      { q: 'Do you replace our engineers?', a: 'No. We work alongside your team. We can own on-call completely or share it with your engineers, whichever suits you.' },
      { q: 'What happens during a major incident?', a: 'Our on-call engineer responds, follows the agreed runbook, keeps your stakeholders updated and escalates to your team when needed. A root cause analysis follows.' },
      { q: 'Can you work with our existing monitoring tools?', a: 'Yes. We start with the tools you already have and recommend changes only where they add real value.' },
    ],
  },
  {
    slug: 'monitoring-observability',
    title: 'Monitoring & Observability',
    short:
      'Splunk, SolarWinds and Prometheus/Grafana engineers who set up your monitors, dashboards and alerts.',
    tagline: 'Know not just that something broke, but why',
    icon: 'fa-eye',
    color: 'green',
    overview: [
      'We give you full-stack visibility into your systems so you can see what is happening, why it happened and how it affects your users.',
      'Our observability engineers are hands-on experts in Splunk, SolarWinds and Prometheus with Grafana. They can set up your monitors and alerts from scratch, or tune the ones you already have, so the right person is told about the right problem at the right time.',
      'We bring metrics, logs and traces together into clear dashboards, and replace noisy alerts with a small number of meaningful ones that point straight at the problem.',
    ],
    highlights: [
      { value: 'Splunk', label: 'Log search, dashboards & alerts' },
      { value: 'SolarWinds', label: 'Network & infrastructure monitoring' },
      { value: 'Prometheus', label: 'Metrics with Grafana dashboards' },
      { value: 'Alerts', label: 'Fewer, smarter, actionable' },
    ],
    idealFor: [
      'Teams drowning in alerts that mostly don\'t matter',
      'Microservice platforms where problems are hard to trace',
      'Companies that hear about outages from their customers first',
      'Businesses that need audit-ready logging',
    ],
    capabilities: [
      { icon: 'fa-bell', title: 'Monitor & Alert Setup', desc: 'Our engineers configure monitors, thresholds and alert routing in Splunk, SolarWinds or Prometheus Alertmanager, connected to email, Slack, Teams or PagerDuty.' },
      { icon: 'fa-magnifying-glass-chart', title: 'Splunk Engineering', desc: 'Data onboarding, searches, saved alerts and dashboards in Splunk, so your logs answer questions instead of just filling disks.' },
      { icon: 'fa-network-wired', title: 'SolarWinds Monitoring', desc: 'Server, network device and application monitoring in SolarWinds, with sensible thresholds and clear escalation.' },
      { icon: 'fa-fire', title: 'Prometheus & Grafana', desc: 'Exporters, recording and alert rules, and Grafana dashboards for Kubernetes, cloud and application metrics.' },
      { icon: 'fa-gauge', title: 'Custom Dashboards', desc: 'Business and technical dashboards for every audience, from engineers to executives.' },
      { icon: 'fa-route', title: 'Distributed Tracing', desc: 'Follow a single request across services to find exactly where time is lost or errors start.' },
      { icon: 'fa-file-lines', title: 'Log Aggregation', desc: 'All your logs in one searchable place, with retention policies that fit your compliance needs.' },
      { icon: 'fa-brain', title: 'Anomaly Detection', desc: 'Spot unusual patterns early, before they turn into incidents.' },
      { icon: 'fa-robot', title: 'Synthetic Monitoring', desc: 'Automated checks of key user journeys like sign-in and checkout, around the clock.' },
      { icon: 'fa-filter', title: 'Alert Noise Reduction', desc: 'Grouping, deduplication and better thresholds so on-call engineers only get woken for real problems.' },
    ],
    process: [
      { title: 'Audit', desc: 'Review what you monitor today and where the gaps and noisy alerts are.' },
      { title: 'Design', desc: 'Plan metrics, logs, traces and alerts around your SLOs and user journeys.' },
      { title: 'Implement', desc: 'Instrument services, build dashboards and tune alerts.' },
      { title: 'Hand Over', desc: 'Train your team and document everything, or let us keep running it for you.' },
    ],
    benefits: [
      'Problems spotted before customers notice',
      'Faster troubleshooting with all the data in one place',
      'Calmer on-call with far fewer false alarms',
      'Clear insight into real user experience',
    ],
    tools: ['Splunk', 'SolarWinds', 'Prometheus', 'Grafana', 'Alertmanager', 'Loki', 'OpenTelemetry', 'Jaeger', 'ELK Stack', 'Datadog', 'New Relic', 'CloudWatch'],
    faqs: [
      { q: 'Can you set up monitors and alerts in Splunk, SolarWinds or Prometheus/Grafana?', a: 'Yes. We have observability engineers who specialise in each of these tools. They can build your monitors, dashboards and alerts from scratch, or review and tune an existing setup.' },
      { q: 'Do we need to change our tools?', a: 'Not necessarily. We can improve what you already use, or recommend open-source or commercial tools that fit your budget.' },
      { q: 'How do you reduce alert noise?', a: 'We tie alerts to user impact and SLOs, group related alerts together and remove ones nobody acts on.' },
      { q: 'Can you monitor third-party services we rely on?', a: 'Yes. Synthetic checks and API monitoring cover payment gateways, email providers and other external services.' },
    ],
  },
  {
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    short:
      'A dedicated security team of two cybersecurity experts and a security architect, with Palo Alto Networks certified engineers.',
    tagline: 'Security designed in, watched around the clock',
    icon: 'fa-user-shield',
    color: 'blue',
    overview: [
      'Our cybersecurity specialisation is led by a dedicated team: two cybersecurity experts and a security architect. Our Palo Alto Networks certified engineers design, deploy and manage next-generation firewalls and network security for your business.',
      'We combine security architecture, firewall management and security monitoring with our SRE practice, so your systems stay both reliable and protected. Security events are watched by the same team that keeps your platform running.',
    ],
    highlights: [
      { value: '2 Experts', label: 'Cybersecurity specialists' },
      { value: '1 Architect', label: 'Security architecture lead' },
      { value: 'Palo Alto', label: 'Networks certified engineers' },
      { value: '24/7', label: 'Security monitoring' },
    ],
    idealFor: [
      'Companies running or planning Palo Alto Networks firewalls',
      'Businesses that need a security architecture review',
      'Teams without in-house security specialists',
      'Organisations preparing for audits such as ISO 27001 or SOC 2',
    ],
    capabilities: [
      { icon: 'fa-sitemap', title: 'Security Architecture', desc: 'Our security architect designs network segmentation, zero-trust access and secure cloud and on-premise architecture.' },
      { icon: 'fa-shield-halved', title: 'Palo Alto Firewall Management', desc: 'Certified engineers deploy, configure and manage Palo Alto Networks next-generation firewalls, policies and upgrades.' },
      { icon: 'fa-satellite-dish', title: 'Security Monitoring', desc: 'Security events and logs collected and correlated, with alerts sent to our team for triage around the clock.' },
      { icon: 'fa-bug', title: 'Vulnerability Management', desc: 'Regular scanning, risk-based prioritisation and tracked remediation of vulnerabilities.' },
      { icon: 'fa-key', title: 'Identity & Access', desc: 'Least-privilege access, multi-factor authentication and VPN access reviewed and enforced.' },
      { icon: 'fa-clipboard-check', title: 'Compliance & Hardening', desc: 'Configuration hardening and audit-ready evidence aligned with ISO 27001 and SOC 2 practices.' },
    ],
    process: [
      { title: 'Assess', desc: 'Review your architecture, firewall rules, access controls and current security tools.' },
      { title: 'Design', desc: 'Our security architect plans the target architecture and a prioritised roadmap.' },
      { title: 'Implement', desc: 'Certified engineers deploy and configure firewalls, policies and security monitoring.' },
      { title: 'Protect', desc: 'Ongoing monitoring, rule reviews, patching and regular security reports.' },
    ],
    benefits: [
      'Specialist security skills without hiring a full team',
      'Firewalls managed by Palo Alto Networks certified engineers',
      'Security and reliability handled by one partner',
      'Clear reporting for management and auditors',
    ],
    tools: ['Palo Alto Networks NGFW', 'Panorama', 'GlobalProtect', 'Splunk', 'SIEM', 'Vulnerability Scanners', 'AWS Security Hub', 'Microsoft Defender'],
    faqs: [
      { q: 'Who is on the cybersecurity team?', a: 'Two cybersecurity experts and a security architect. Our network security engineers are Palo Alto Networks certified.' },
      { q: 'Can you manage our existing Palo Alto firewalls?', a: 'Yes. Our certified engineers can review, take over and manage your existing Palo Alto Networks firewalls, or plan and deploy new ones.' },
      { q: 'Do you only work with Palo Alto Networks?', a: 'Palo Alto Networks is our specialisation, but we review and secure whatever architecture and tools you run today.' },
    ],
  },
  {
    slug: 'devops-automation',
    title: 'DevOps Automation',
    short:
      'Fast, safe deployments with high-performance CI/CD pipelines and Infrastructure as Code.',
    tagline: 'From commit to production, safely and repeatably',
    icon: 'fa-gears',
    color: 'blue',
    overview: [
      'We automate the path from code to production so every deployment is predictable, repeatable and safe.',
      'Infrastructure is defined as code, environments match each other, and releases can be rolled back in minutes if something goes wrong.',
    ],
    highlights: [
      { value: 'CI/CD', label: 'Automated build, test & deploy' },
      { value: 'IaC', label: 'Infrastructure as code' },
      { value: 'Rollbacks', label: 'Fast and automatic' },
      { value: 'Security', label: 'Scanning built into pipelines' },
    ],
    idealFor: [
      'Teams that still deploy by hand',
      'Companies with "works on my machine" environment problems',
      'Businesses that want to release more often with less risk',
      'Teams moving to containers and Kubernetes',
    ],
    capabilities: [
      { icon: 'fa-code-branch', title: 'CI/CD Pipelines', desc: 'Automated build, test and deployment pipelines with approvals where you need them.' },
      { icon: 'fa-cubes', title: 'Infrastructure as Code', desc: 'Terraform and Ansible definitions for every environment, reviewed like application code.' },
      { icon: 'fa-dharmachakra', title: 'Kubernetes & Containers', desc: 'Containerise applications and run them reliably on managed Kubernetes.' },
      { icon: 'fa-lock', title: 'DevSecOps', desc: 'Dependency, image and secret scanning built into every pipeline.' },
      { icon: 'fa-rotate-left', title: 'Safe Releases', desc: 'Blue-green and canary deployments with automatic rollback on errors.' },
      { icon: 'fa-key', title: 'Secrets Management', desc: 'Credentials stored and rotated securely, never in code.' },
    ],
    process: [
      { title: 'Map', desc: 'Map how code gets to production today and where it slows down or breaks.' },
      { title: 'Automate', desc: 'Build pipelines and infrastructure code, starting with the biggest pain points.' },
      { title: 'Harden', desc: 'Add testing, security scanning and safe release strategies.' },
      { title: 'Enable', desc: 'Train your developers and hand over documented, maintainable pipelines.' },
    ],
    benefits: [
      'Faster time to market',
      'Consistent, reproducible environments',
      'Fewer failed deployments and human errors',
      'Security checks on every change',
    ],
    tools: ['GitHub Actions', 'GitLab CI', 'Jenkins', 'Argo CD', 'Terraform', 'Ansible', 'Docker', 'Kubernetes', 'Helm', 'Vault'],
    faqs: [
      { q: 'Which CI/CD tool do you use?', a: 'Whichever fits you best. We often build on GitHub Actions or GitLab CI because many teams already use them.' },
      { q: 'Can you automate our existing infrastructure?', a: 'Yes. We can import existing cloud resources into Terraform without rebuilding them.' },
      { q: 'Will our developers be able to maintain it?', a: 'Yes. We document everything and run hands-on sessions so your team is comfortable owning the pipelines.' },
    ],
  },
  {
    slug: 'cloudops',
    title: 'CloudOps',
    short:
      'Day-to-day cloud management with cost optimisation, auto-scaling and disaster recovery.',
    tagline: 'A cloud that is secure, resilient and affordable',
    icon: 'fa-cloud',
    color: 'blue',
    overview: [
      'We manage your cloud infrastructure so it stays cost-effective, secure and ready for any load.',
      'From right-sizing resources and FinOps reporting to backups and disaster recovery drills, we take care of the day-to-day running of your AWS, Azure or Google Cloud environment.',
    ],
    highlights: [
      { value: 'FinOps', label: 'Cost visibility & savings' },
      { value: 'Auto-scaling', label: 'Pay for what you use' },
      { value: 'DR', label: 'Tested recovery plans' },
      { value: 'Multi-cloud', label: 'AWS, Azure, GCP' },
    ],
    idealFor: [
      'Companies whose cloud bill keeps growing',
      'Businesses without a tested disaster recovery plan',
      'Teams planning a migration to the cloud',
      'Organisations with compliance and security requirements',
    ],
    capabilities: [
      { icon: 'fa-piggy-bank', title: 'Cost Optimisation', desc: 'Right-sizing, reserved capacity, spot instances and clear monthly cost reports.' },
      { icon: 'fa-arrows-up-down', title: 'Auto-scaling', desc: 'Scale up for traffic peaks and down when it\'s quiet, automatically.' },
      { icon: 'fa-life-ring', title: 'Backup & Disaster Recovery', desc: 'Automated backups and regular recovery drills so you know you can get back online.' },
      { icon: 'fa-truck-fast', title: 'Cloud Migration', desc: 'Plan and run moves to the cloud or between clouds with minimal downtime.' },
      { icon: 'fa-user-shield', title: 'Security & Compliance', desc: 'Identity and access controls, encryption, patching and audit logging.' },
      { icon: 'fa-network-wired', title: 'Networking', desc: 'Secure VPCs, VPNs, load balancers and DNS, designed for performance.' },
    ],
    process: [
      { title: 'Review', desc: 'Review architecture, costs, security posture and recovery readiness.' },
      { title: 'Optimise', desc: 'Deliver quick cost and security wins, then a longer-term plan.' },
      { title: 'Operate', desc: 'Run day-to-day operations, patching, backups and scaling.' },
      { title: 'Report', desc: 'Monthly cost, security and availability reports with recommendations.' },
    ],
    benefits: [
      'Lower and more predictable cloud costs',
      'High availability and resilience',
      'Confidence that you can recover from a disaster',
      'Security and compliance kept up to date',
    ],
    tools: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Terraform', 'Kubernetes', 'CloudWatch', 'Azure Monitor', 'Velero'],
    faqs: [
      { q: 'Which clouds do you support?', a: 'AWS, Microsoft Azure and Google Cloud, as well as hybrid setups with on-premise servers.' },
      { q: 'How do you find cost savings?', a: 'We analyse usage, remove idle resources, right-size services and use discounts like reserved and spot capacity.' },
      { q: 'Do we keep ownership of our cloud accounts?', a: 'Always. We work inside your accounts with access you control.' },
    ],
  },
  {
    slug: 'performance-engineering',
    title: 'Performance Engineering',
    short:
      'Load testing, capacity planning and tuning to remove bottlenecks before they affect users.',
    tagline: 'Be ready for your biggest day before it arrives',
    icon: 'fa-gauge-high',
    color: 'green',
    overview: [
      'We make sure your systems can handle growth by finding and removing performance bottlenecks before they affect your users.',
      'Realistic load tests show how your platform behaves under pressure, and capacity planning tells you what you need before a launch, campaign or seasonal peak.',
    ],
    highlights: [
      { value: 'Load tests', label: 'Realistic traffic patterns' },
      { value: 'Capacity', label: 'Planned before peaks' },
      { value: 'Tuning', label: 'App, database & infra' },
      { value: 'Speed', label: 'Faster pages and APIs' },
    ],
    idealFor: [
      'E-commerce sites before sale events',
      'Apps preparing for a launch or marketing campaign',
      'Platforms with slow pages or APIs',
      'Teams over-provisioning servers "just in case"',
    ],
    capabilities: [
      { icon: 'fa-weight-hanging', title: 'Load & Stress Testing', desc: 'Simulate real user traffic to find breaking points safely.' },
      { icon: 'fa-chart-area', title: 'Capacity Planning', desc: 'Forecast the resources you need for expected growth and peaks.' },
      { icon: 'fa-sliders', title: 'Application Tuning', desc: 'Profile code and fix slow endpoints, memory leaks and inefficient queries.' },
      { icon: 'fa-database', title: 'Database Optimisation', desc: 'Indexes, query tuning, caching and replication for fast data access.' },
      { icon: 'fa-bolt', title: 'Caching & CDN', desc: 'Serve content faster with the right caching layers and edge delivery.' },
      { icon: 'fa-repeat', title: 'Continuous Performance Testing', desc: 'Performance checks in your pipeline so regressions are caught early.' },
    ],
    process: [
      { title: 'Baseline', desc: 'Measure current performance and define targets.' },
      { title: 'Test', desc: 'Run load and stress tests based on real traffic patterns.' },
      { title: 'Tune', desc: 'Fix the bottlenecks we find across code, database and infrastructure.' },
      { title: 'Verify', desc: 'Re-test to prove the gains and plan capacity for what comes next.' },
    ],
    benefits: [
      'Confidence before launches and peak seasons',
      'Faster response times for your users',
      'Lower infrastructure costs by removing over-provisioning',
      'Performance problems caught before release',
    ],
    tools: ['k6', 'JMeter', 'Gatling', 'Locust', 'Grafana', 'Redis', 'PostgreSQL', 'Cloudflare'],
    faqs: [
      { q: 'Will load testing affect our live users?', a: 'No. We test in a staging environment or carefully schedule controlled tests with you.' },
      { q: 'How realistic are the tests?', a: 'We build test scenarios from your real traffic patterns and key user journeys.' },
      { q: 'What do we get at the end?', a: 'A report with results, the fixes made, remaining risks and a capacity plan.' },
    ],
  },
  {
    slug: 'web-hosting-for-smbs',
    title: 'Web Hosting for SMBs',
    short:
      'Fast, secure, fully managed hosting for growing businesses, optimised for conversion.',
    tagline: 'Enterprise-grade hosting, sized for growing businesses',
    icon: 'fa-laptop-code',
    color: 'green',
    overview: [
      'We provide fully managed hosting for small and medium businesses, with the same focus on security, speed and reliability we bring to large platforms.',
      'You get a fast website, daily backups and real engineers watching it, without having to manage servers yourself.',
    ],
    highlights: [
      { value: 'Managed', label: 'We run it, you grow' },
      { value: 'Backups', label: 'Automated every day' },
      { value: 'SSL & WAF', label: 'Security included' },
      { value: 'CDN', label: 'Fast pages worldwide' },
    ],
    idealFor: [
      'Small businesses and online shops',
      'Agencies hosting client websites',
      'Companies outgrowing cheap shared hosting',
      'Brands that need a fast, secure site for marketing',
    ],
    capabilities: [
      { icon: 'fa-shield', title: 'Managed Security', desc: 'Web application firewall, malware scanning and regular patching.' },
      { icon: 'fa-clock-rotate-left', title: 'Daily Backups', desc: 'Automated daily backups with simple restores when you need them.' },
      { icon: 'fa-globe', title: 'Global CDN', desc: 'Content served from locations close to your visitors for fast loading.' },
      { icon: 'fa-certificate', title: 'Free SSL', desc: 'HTTPS certificates set up and renewed automatically.' },
      { icon: 'fa-heart-pulse', title: 'Uptime Monitoring', desc: 'Your site is checked around the clock, and we respond if it goes down.' },
      { icon: 'fa-envelope', title: 'Domain & Email Setup', desc: 'Help with domains, DNS and business email configuration.' },
    ],
    process: [
      { title: 'Plan', desc: 'Understand your site, traffic and goals, and pick the right plan.' },
      { title: 'Migrate', desc: 'Move your site with no or minimal downtime.' },
      { title: 'Optimise', desc: 'Tune speed, caching and security settings.' },
      { title: 'Support', desc: 'Ongoing monitoring, updates and expert help when you need it.' },
    ],
    benefits: [
      'Peace of mind about security and backups',
      'Faster pages that help SEO and sales',
      'No servers to manage yourself',
      'Real technical experts on hand',
    ],
    tools: ['Vercel', 'Cloudflare', 'AWS', 'Nginx', 'WordPress', 'Next.js', 'Let\'s Encrypt'],
    faqs: [
      { q: 'Can you move our existing website?', a: 'Yes. We handle the migration and plan it to avoid downtime.' },
      { q: 'Do you host WordPress sites?', a: 'Yes, as well as modern frameworks like React and Next.js and static sites.' },
      { q: 'What happens if our site goes down?', a: 'Our monitoring alerts our team, who investigate and fix the problem and keep you informed.' },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
