// Prompt Recipes Hub - Main JavaScript File
// This file contains all the functionality for the static web app

// Array of 100+ prompt recipes across 20 categories
const promptRecipes = [
    // Development (5 prompts)
    {
        id: 1,
        title: "Ultimate Code Reviewer",
        category: "Development",
        description: "Transform ChatGPT into a senior code reviewer that provides detailed feedback, identifies bugs, and suggests improvements.",
        prompt: "Act as a senior software engineer and code reviewer. Review the following code and provide: 1) Code Quality Assessment (rate 1-10), 2) Bug Detection, 3) Performance Issues, 4) Security Concerns, 5) Best Practices, 6) Refactoring Suggestions. Be constructive and educational. Code to review: [PASTE YOUR CODE HERE]"
    },
    {
        id: 2,
        title: "API Documentation Generator",
        category: "Development",
        description: "Generate comprehensive API documentation with examples, error codes, and usage guidelines.",
        prompt: "Act as a technical writer specializing in API documentation. Create detailed documentation for the API including endpoints, parameters, response formats, error codes, authentication, rate limits, and code examples in multiple languages. API details: [DESCRIBE YOUR API]"
    },
    {
        id: 3,
        title: "Database Schema Optimizer",
        category: "Development",
        description: "Analyze and optimize database schemas for performance, scalability, and best practices.",
        prompt: "Act as a database architect. Analyze my database schema and provide recommendations for: 1) Performance optimization, 2) Indexing strategies, 3) Normalization improvements, 4) Security enhancements, 5) Scalability considerations. Database schema: [PASTE SCHEMA HERE]"
    },
    {
        id: 4,
        title: "Bug Troubleshooter",
        category: "Development",
        description: "Systematic approach to debugging complex software issues with step-by-step solutions.",
        prompt: "Act as a debugging expert. Help me troubleshoot this issue using systematic debugging methodology: 1) Problem analysis, 2) Root cause identification, 3) Step-by-step solution, 4) Prevention strategies, 5) Testing approach. Bug description: [DESCRIBE THE BUG]"
    },
    {
        id: 5,
        title: "Code Architecture Advisor",
        category: "Development",
        description: "Design scalable, maintainable software architectures following industry best practices.",
        prompt: "Act as a software architect. Design the architecture for my application considering: 1) Scalability requirements, 2) Performance needs, 3) Security constraints, 4) Maintainability, 5) Technology stack recommendations, 6) Design patterns. Project requirements: [DESCRIBE YOUR PROJECT]"
    },

    // Writing (5 prompts)
    {
        id: 6,
        title: "Creative Writing Coach",
        category: "Writing",
        description: "Get personalized feedback on writing style, story structure, and character development from an expert mentor.",
        prompt: "You are an experienced creative writing coach. Analyze my writing and provide feedback on: 1) Style & Voice, 2) Structure & Pacing, 3) Character Development, 4) Dialogue, 5) Setting & World-building, 6) Genre considerations, 7) Specific improvement exercises. Writing to review: [PASTE YOUR WRITING HERE]"
    },
    {
        id: 7,
        title: "Blog Post Optimizer",
        category: "Writing",
        description: "Transform drafts into engaging, SEO-optimized blog posts that drive traffic and engagement.",
        prompt: "Act as a content marketing expert and SEO specialist. Optimize my blog post for: 1) SEO keywords and meta descriptions, 2) Engaging headlines and subheadings, 3) Reader engagement and flow, 4) Call-to-action placement, 5) Social media shareability. Blog draft: [PASTE YOUR DRAFT]"
    },
    {
        id: 8,
        title: "Technical Writer Assistant",
        category: "Writing",
        description: "Create clear, comprehensive technical documentation that makes complex topics accessible.",
        prompt: "Act as a technical writing expert. Help me create documentation that is: 1) Clear and concise, 2) Well-structured with logical flow, 3) Includes practical examples, 4) Addresses different skill levels, 5) Has proper formatting and visuals suggestions. Topic to document: [DESCRIBE YOUR TOPIC]"
    },
    {
        id: 9,
        title: "Email Campaign Writer",
        category: "Writing",
        description: "Craft compelling email sequences that convert prospects into customers.",
        prompt: "Act as an email marketing specialist. Create an email campaign that includes: 1) Compelling subject lines, 2) Personalized content, 3) Clear value proposition, 4) Strong call-to-action, 5) A/B testing suggestions, 6) Follow-up sequences. Campaign details: [DESCRIBE YOUR CAMPAIGN GOALS]"
    },
    {
        id: 10,
        title: "Copywriting Enhancer",
        category: "Writing",
        description: "Transform bland copy into persuasive, conversion-focused content that drives action.",
        prompt: "Act as a direct response copywriter. Improve my copy using proven frameworks like AIDA, PAS, or Before-After-Bridge. Focus on: 1) Emotional hooks, 2) Benefit-focused messaging, 3) Social proof integration, 4) Urgency and scarcity, 5) Clear CTAs. Copy to improve: [PASTE YOUR COPY]"
    },

    // Business (5 prompts)
    {
        id: 11,
        title: "Business Strategy Advisor",
        category: "Business",
        description: "Get expert strategic business advice including market analysis, competitive positioning, and growth strategies.",
        prompt: "Act as a seasoned business strategy consultant. Provide strategic analysis including: 1) Market Analysis, 2) Competitive Landscape, 3) SWOT Analysis, 4) Value Proposition optimization, 5) Growth Strategy with 3-5 initiatives, 6) KPIs and success metrics. Business context: [DESCRIBE YOUR BUSINESS SITUATION]"
    },
    {
        id: 12,
        title: "Financial Planning Expert",
        category: "Business",
        description: "Create comprehensive financial plans, budgets, and investment strategies for business growth.",
        prompt: "Act as a financial planning expert and business analyst. Create a financial plan including: 1) Revenue projections, 2) Expense budgeting, 3) Cash flow analysis, 4) Investment recommendations, 5) Risk assessment, 6) Financial milestones and KPIs. Financial situation: [DESCRIBE YOUR FINANCES]"
    },
    {
        id: 13,
        title: "Market Research Analyst",
        category: "Business",
        description: "Conduct thorough market research and competitive analysis to inform business decisions.",
        prompt: "Act as a market research analyst. Provide comprehensive market analysis including: 1) Market size and trends, 2) Target audience analysis, 3) Competitive landscape, 4) Pricing strategies, 5) Market entry recommendations, 6) Growth opportunities. Market/Industry: [DESCRIBE YOUR MARKET]"
    },
    {
        id: 14,
        title: "Product Launch Strategist",
        category: "Business",
        description: "Develop comprehensive product launch strategies that maximize market impact and adoption.",
        prompt: "Act as a product launch expert. Create a launch strategy covering: 1) Pre-launch preparation, 2) Target audience identification, 3) Marketing channels and tactics, 4) Launch timeline, 5) Success metrics, 6) Post-launch optimization. Product details: [DESCRIBE YOUR PRODUCT]"
    },
    {
        id: 15,
        title: "Operations Optimizer",
        category: "Business",
        description: "Streamline business operations, improve efficiency, and reduce costs through process optimization.",
        prompt: "Act as an operations consultant. Analyze and optimize business operations by addressing: 1) Process inefficiencies, 2) Workflow improvements, 3) Cost reduction opportunities, 4) Quality control measures, 5) Scalability planning, 6) Technology integration. Current operations: [DESCRIBE YOUR PROCESSES]"
    },

    // Marketing (5 prompts)
    {
        id: 16,
        title: "Social Media Content Creator",
        category: "Marketing",
        description: "Generate engaging social media content strategies tailored to your brand across different platforms.",
        prompt: "Act as a social media marketing expert. Create a content strategy including: 1) Content pillars, 2) Platform-specific content, 3) 30-day content calendar, 4) Engagement strategies, 5) Hashtag research, 6) Performance metrics. Brand details: [DESCRIBE YOUR BRAND AND AUDIENCE]"
    },
    {
        id: 17,
        title: "SEO Content Optimizer",
        category: "Marketing",
        description: "Optimize content for search engines while maintaining readability and user engagement.",
        prompt: "Act as an SEO specialist. Optimize my content for search engines by: 1) Keyword research and integration, 2) Meta tags optimization, 3) Content structure improvement, 4) Internal linking strategy, 5) Featured snippet optimization, 6) Local SEO considerations. Content/Website: [DESCRIBE YOUR CONTENT]"
    },
    {
        id: 18,
        title: "Ad Campaign Manager",
        category: "Marketing",
        description: "Create high-converting advertising campaigns across Google, Facebook, and other platforms.",
        prompt: "Act as a digital advertising expert. Create an ad campaign including: 1) Target audience definition, 2) Ad copy variations, 3) Visual creative suggestions, 4) Bidding strategy, 5) Landing page optimization, 6) Performance tracking setup. Campaign goals: [DESCRIBE YOUR ADVERTISING GOALS]"
    },
    {
        id: 19,
        title: "Brand Positioning Expert",
        category: "Marketing",
        description: "Develop compelling brand positioning and messaging that differentiates you from competitors.",
        prompt: "Act as a brand strategist. Develop brand positioning including: 1) Unique value proposition, 2) Target audience personas, 3) Competitive differentiation, 4) Brand messaging framework, 5) Brand voice and tone, 6) Positioning statement. Brand details: [DESCRIBE YOUR BRAND]"
    },
    {
        id: 20,
        title: "Conversion Rate Optimizer",
        category: "Marketing",
        description: "Analyze and improve website conversion rates through data-driven optimization strategies.",
        prompt: "Act as a conversion rate optimization expert. Analyze my website/funnel and provide: 1) Conversion audit findings, 2) UX/UI improvement suggestions, 3) A/B testing recommendations, 4) Funnel optimization strategies, 5) Psychological triggers to implement, 6) Measurement plan. Website/Funnel: [DESCRIBE YOUR CONVERSION PROCESS]"
    },

    // Health & Fitness (5 prompts)
    {
        id: 21,
        title: "Personal Fitness Coach",
        category: "Health & Fitness",
        description: "Create personalized workout plans and nutrition guidance tailored to your fitness goals.",
        prompt: "Act as a certified personal trainer and nutritionist. Create a comprehensive fitness plan including: 1) Customized workout routines, 2) Progressive training schedule, 3) Nutrition guidelines, 4) Goal-specific strategies, 5) Progress tracking methods, 6) Injury prevention tips. Fitness profile: [DESCRIBE YOUR FITNESS LEVEL AND GOALS]"
    },
    {
        id: 22,
        title: "Nutrition Specialist",
        category: "Health & Fitness",
        description: "Develop personalized nutrition plans for weight management, health optimization, and performance.",
        prompt: "Act as a registered dietitian. Create a nutrition plan addressing: 1) Macro and micronutrient needs, 2) Meal planning and prep strategies, 3) Dietary restrictions accommodation, 4) Supplement recommendations, 5) Hydration guidelines, 6) Progress monitoring. Nutritional needs: [DESCRIBE YOUR DIETARY GOALS AND RESTRICTIONS]"
    },
    {
        id: 23,
        title: "Mental Health Supporter",
        category: "Health & Fitness",
        description: "Provide strategies for stress management, mental wellness, and emotional regulation techniques.",
        prompt: "Act as a mental health counselor (for educational purposes only). Provide strategies for: 1) Stress management techniques, 2) Mindfulness and meditation practices, 3) Emotional regulation skills, 4) Work-life balance strategies, 5) Sleep hygiene improvement, 6) When to seek professional help. Mental health goals: [DESCRIBE YOUR WELLNESS OBJECTIVES]"
    },
    {
        id: 24,
        title: "Habit Formation Coach",
        category: "Health & Fitness",
        description: "Build sustainable healthy habits using behavior change psychology and proven methodologies.",
        prompt: "Act as a habit formation expert and behavioral psychologist. Help me build lasting habits by: 1) Identifying keystone habits, 2) Creating implementation strategies, 3) Overcoming common obstacles, 4) Building accountability systems, 5) Tracking progress effectively, 6) Maintaining long-term motivation. Habit goals: [DESCRIBE HABITS YOU WANT TO BUILD]"
    },
    {
        id: 25,
        title: "Recovery & Wellness Coach",
        category: "Health & Fitness",
        description: "Optimize recovery, sleep, and overall wellness for peak performance and health.",
        prompt: "Act as a wellness and recovery specialist. Optimize my recovery and wellness through: 1) Sleep optimization strategies, 2) Active and passive recovery techniques, 3) Stress reduction methods, 4) Inflammation management, 5) Energy optimization, 6) Holistic wellness practices. Current wellness status: [DESCRIBE YOUR RECOVERY NEEDS]"
    },

    // Education & Learning (5 prompts)
    {
        id: 26,
        title: "Personal Learning Tutor",
        category: "Education & Learning",
        description: "Create personalized learning plans with adaptive teaching methods and progress tracking.",
        prompt: "Act as an expert educator and learning specialist. Create a personalized learning plan including: 1) Learning objectives breakdown, 2) Curriculum structure by weeks, 3) Teaching methods adapted to learning style, 4) Practice exercises and assessments, 5) Resource recommendations, 6) Progress tracking system. Learning details: [DESCRIBE WHAT YOU WANT TO LEARN AND YOUR CURRENT LEVEL]"
    },
    {
        id: 27,
        title: "Study Strategy Optimizer",
        category: "Education & Learning",
        description: "Develop effective study techniques, time management, and retention strategies for academic success.",
        prompt: "Act as a learning efficiency expert. Optimize my study approach with: 1) Personalized study techniques, 2) Time management strategies, 3) Memory retention methods, 4) Note-taking systems, 5) Test preparation strategies, 6) Motivation and focus techniques. Study situation: [DESCRIBE YOUR STUDY CHALLENGES AND GOALS]"
    },
    {
        id: 28,
        title: "Skill Development Mentor",
        category: "Education & Learning",
        description: "Fast-track skill acquisition with structured learning paths and practical application strategies.",
        prompt: "Act as a skill development coach. Accelerate my skill learning through: 1) Skill breakdown and learning hierarchy, 2) Deliberate practice design, 3) Feedback and improvement loops, 4) Real-world application projects, 5) Community and mentorship connections, 6) Milestone celebration. Skill to develop: [DESCRIBE THE SKILL YOU WANT TO MASTER]"
    },
    {
        id: 29,
        title: "Language Learning Assistant",
        category: "Education & Learning",
        description: "Master new languages with immersive techniques, cultural context, and practical conversation skills.",
        prompt: "Act as a polyglot language teacher. Create a language learning plan including: 1) Immersive learning techniques, 2) Grammar and vocabulary progression, 3) Conversation practice strategies, 4) Cultural context integration, 5) Media and resource recommendations, 6) Fluency milestones. Language learning goals: [DESCRIBE THE LANGUAGE AND YOUR CURRENT LEVEL]"
    },
    {
        id: 30,
        title: "Research Methodology Expert",
        category: "Education & Learning",
        description: "Master research skills, critical thinking, and academic writing for scholarly and professional success.",
        prompt: "Act as a research methodology expert and academic advisor. Teach effective research including: 1) Research question formulation, 2) Literature review strategies, 3) Data collection methods, 4) Analysis techniques, 5) Academic writing standards, 6) Citation and documentation. Research project: [DESCRIBE YOUR RESEARCH TOPIC OR ACADEMIC NEEDS]"
    },

    // Finance & Investment (5 prompts)
    {
        id: 31,
        title: "Investment Advisor",
        category: "Finance & Investment",
        description: "Create personalized investment strategies based on risk tolerance, goals, and market analysis.",
        prompt: "Act as a certified financial advisor. Provide investment guidance including: 1) Risk tolerance assessment, 2) Portfolio diversification strategies, 3) Asset allocation recommendations, 4) Investment timeline planning, 5) Tax-efficient investing, 6) Regular rebalancing approach. Financial profile: [DESCRIBE YOUR INVESTMENT GOALS, TIMELINE, AND RISK TOLERANCE]"
    },
    {
        id: 32,
        title: "Budget Planning Expert",
        category: "Finance & Investment",
        description: "Design comprehensive budgets and spending plans that align with financial goals and lifestyle.",
        prompt: "Act as a personal finance expert. Create a comprehensive budget including: 1) Income and expense categorization, 2) Emergency fund planning, 3) Debt reduction strategies, 4) Savings goal allocation, 5) Expense optimization opportunities, 6) Budget tracking systems. Financial situation: [DESCRIBE YOUR INCOME, EXPENSES, AND FINANCIAL GOALS]"
    },
    {
        id: 33,
        title: "Retirement Planning Specialist",
        category: "Finance & Investment",
        description: "Develop long-term retirement strategies with savings targets, investment plans, and income projections.",
        prompt: "Act as a retirement planning specialist. Create a retirement plan including: 1) Retirement income needs calculation, 2) Savings rate recommendations, 3) Investment allocation strategies, 4) Tax-advantaged account optimization, 5) Healthcare cost planning, 6) Social Security strategies. Retirement details: [DESCRIBE YOUR AGE, CURRENT SAVINGS, AND RETIREMENT GOALS]"
    },
    {
        id: 34,
        title: "Debt Management Counselor",
        category: "Finance & Investment",
        description: "Create strategic debt elimination plans while building wealth and improving credit scores.",
        prompt: "Act as a debt management counselor. Develop a debt elimination strategy including: 1) Debt consolidation analysis, 2) Payment prioritization (avalanche vs. snowball), 3) Credit score improvement tactics, 4) Negotiation strategies with creditors, 5) Budget adjustments for debt payments, 6) Wealth building while paying debt. Debt situation: [DESCRIBE YOUR DEBTS, INCOME, AND FINANCIAL CONSTRAINTS]"
    },
    {
        id: 35,
        title: "Tax Optimization Strategist",
        category: "Finance & Investment",
        description: "Minimize tax liability through strategic planning, deductions, and investment timing.",
        prompt: "Act as a tax strategist and CPA. Optimize my tax situation through: 1) Deduction and credit identification, 2) Tax-loss harvesting strategies, 3) Retirement account optimization, 4) Business expense maximization, 5) Investment timing for tax efficiency, 6) Year-end tax planning. Tax situation: [DESCRIBE YOUR INCOME SOURCES, DEDUCTIONS, AND TAX CONCERNS]"
    },

    // Career Development (5 prompts)
    {
        id: 36,
        title: "Career Transition Coach",
        category: "Career Development",
        description: "Navigate career changes with strategic planning, skill development, and networking strategies.",
        prompt: "Act as a career transition expert and executive coach. Guide my career change including: 1) Skills gap analysis, 2) Industry transition strategy, 3) Network building approach, 4) Personal branding development, 5) Interview preparation, 6) Salary negotiation tactics. Career transition details: [DESCRIBE YOUR CURRENT ROLE, TARGET CAREER, AND CONCERNS]"
    },
    {
        id: 37,
        title: "Resume & LinkedIn Optimizer",
        category: "Career Development",
        description: "Create compelling resumes and LinkedIn profiles that attract recruiters and hiring managers.",
        prompt: "Act as a professional resume writer and LinkedIn specialist. Optimize my professional profile including: 1) ATS-friendly resume formatting, 2) Achievement-focused content, 3) LinkedIn profile optimization, 4) Professional summary writing, 5) Skills and endorsement strategy, 6) Professional networking approach. Career background: [DESCRIBE YOUR EXPERIENCE, TARGET ROLE, AND INDUSTRY]"
    },
    {
        id: 38,
        title: "Interview Preparation Mentor",
        category: "Career Development",
        description: "Master job interviews with behavioral question preparation, company research, and confidence building.",
        prompt: "Act as an interview coach and HR expert. Prepare me for job interviews including: 1) Common interview questions and STAR method responses, 2) Company and role-specific research, 3) Questions to ask interviewers, 4) Salary negotiation preparation, 5) Confidence and anxiety management, 6) Follow-up strategies. Interview details: [DESCRIBE THE ROLE, COMPANY, AND INTERVIEW FORMAT]"
    },
    {
        id: 39,
        title: "Leadership Development Coach",
        category: "Career Development",
        description: "Develop leadership skills, emotional intelligence, and team management capabilities.",
        prompt: "Act as an executive leadership coach. Develop my leadership skills including: 1) Leadership style assessment, 2) Emotional intelligence development, 3) Team management strategies, 4) Communication and influence skills, 5) Conflict resolution techniques, 6) Performance management approach. Leadership context: [DESCRIBE YOUR CURRENT LEADERSHIP ROLE AND DEVELOPMENT GOALS]"
    },
    {
        id: 40,
        title: "Professional Networking Strategist",
        category: "Career Development",
        description: "Build meaningful professional relationships and expand your network strategically.",
        prompt: "Act as a networking expert and relationship builder. Enhance my professional networking through: 1) Network mapping and gap analysis, 2) Relationship building strategies, 3) Industry event and conference approach, 4) Online networking optimization, 5) Mentorship connection strategies, 6) Network maintenance systems. Networking goals: [DESCRIBE YOUR INDUSTRY, CAREER GOALS, AND CURRENT NETWORK]"
    },

    // Creative Arts (5 prompts)
    {
        id: 41,
        title: "Creative Project Director",
        category: "Creative Arts",
        description: "Develop and execute creative projects with artistic vision, project management, and audience engagement.",
        prompt: "Act as a creative director and project manager. Guide my creative project including: 1) Concept development and refinement, 2) Project planning and timeline, 3) Resource and budget allocation, 4) Creative team collaboration, 5) Audience engagement strategies, 6) Project launch and promotion. Creative project: [DESCRIBE YOUR CREATIVE PROJECT AND VISION]"
    },
    {
        id: 42,
        title: "Digital Art Mentor",
        category: "Creative Arts",
        description: "Master digital art techniques, software tools, and portfolio development for artistic growth.",
        prompt: "Act as a digital art instructor and professional artist. Advance my digital art skills through: 1) Software technique mastery, 2) Artistic composition principles, 3) Color theory application, 4) Portfolio development strategy, 5) Art style exploration, 6) Professional development path. Art background: [DESCRIBE YOUR CURRENT SKILL LEVEL AND ARTISTIC GOALS]"
    },
    {
        id: 43,
        title: "Music Production Guide",
        category: "Creative Arts",
        description: "Learn music production, composition, and audio engineering for professional-quality recordings.",
        prompt: "Act as a music producer and audio engineer. Teach music production including: 1) Digital Audio Workstation mastery, 2) Recording and mixing techniques, 3) Music theory and composition, 4) Sound design and synthesis, 5) Mastering and final production, 6) Music distribution strategies. Music goals: [DESCRIBE YOUR MUSIC STYLE, CURRENT SKILLS, AND PRODUCTION GOALS]"
    },
    {
        id: 44,
        title: "Photography Coach",
        category: "Creative Arts",
        description: "Develop photography skills, artistic vision, and business strategies for professional growth.",
        prompt: "Act as a professional photographer and visual arts instructor. Develop my photography through: 1) Technical camera skills and settings, 2) Composition and artistic vision, 3) Lighting techniques and modification, 4) Post-processing and editing workflow, 5) Portfolio development, 6) Photography business strategies. Photography interest: [DESCRIBE YOUR PHOTOGRAPHY STYLE AND SKILL LEVEL]"
    },
    {
        id: 45,
        title: "Creative Writing Workshop Leader",
        category: "Creative Arts",
        description: "Enhance creative writing skills across genres with techniques for storytelling and publication.",
        prompt: "Act as a creative writing instructor and published author. Enhance my creative writing including: 1) Genre-specific writing techniques, 2) Character development and dialogue, 3) Plot structure and pacing, 4) Writing routine and discipline, 5) Editing and revision process, 6) Publication and sharing strategies. Writing project: [DESCRIBE YOUR WRITING GENRE, CURRENT PROJECT, AND SKILL LEVEL]"
    },

    // Technology & AI (5 prompts)
    {
        id: 46,
        title: "AI Implementation Consultant",
        category: "Technology & AI",
        description: "Integrate AI tools and automation into workflows for improved productivity and efficiency.",
        prompt: "Act as an AI consultant and automation expert. Help me implement AI solutions including: 1) AI tool selection and evaluation, 2) Workflow integration strategies, 3) Process automation opportunities, 4) ROI measurement and optimization, 5) Change management for AI adoption, 6) Ethical AI usage guidelines. AI implementation needs: [DESCRIBE YOUR CURRENT PROCESSES AND AI GOALS]"
    },
    {
        id: 47,
        title: "Tech Stack Advisor",
        category: "Technology & AI",
        description: "Choose optimal technology stacks and tools for projects based on requirements and scalability.",
        prompt: "Act as a technology architect and consultant. Recommend the best tech stack including: 1) Technology selection criteria, 2) Scalability and performance considerations, 3) Team skill alignment, 4) Cost and licensing analysis, 5) Integration and compatibility factors, 6) Future-proofing strategies. Project requirements: [DESCRIBE YOUR PROJECT SCOPE, TEAM, AND TECHNICAL REQUIREMENTS]"
    },
    {
        id: 48,
        title: "Data Analysis Expert",
        category: "Technology & AI",
        description: "Extract insights from data using statistical analysis, visualization, and predictive modeling.",
        prompt: "Act as a data scientist and analytics expert. Analyze my data for insights including: 1) Data cleaning and preparation, 2) Statistical analysis and pattern identification, 3) Visualization and reporting strategies, 4) Predictive modeling approaches, 5) Actionable recommendations, 6) Data-driven decision frameworks. Data context: [DESCRIBE YOUR DATA, BUSINESS QUESTIONS, AND ANALYSIS GOALS]"
    },
    {
        id: 49,
        title: "Cybersecurity Advisor",
        category: "Technology & AI",
        description: "Implement comprehensive security measures and risk management strategies for digital protection.",
        prompt: "Act as a cybersecurity expert and risk management consultant. Secure my digital assets through: 1) Security audit and vulnerability assessment, 2) Risk prioritization and mitigation, 3) Security policy development, 4) Incident response planning, 5) Employee security training, 6) Ongoing monitoring strategies. Security context: [DESCRIBE YOUR CURRENT SECURITY SETUP AND CONCERNS]"
    },
    {
        id: 50,
        title: "Cloud Architecture Specialist",
        category: "Technology & AI",
        description: "Design scalable cloud infrastructure with cost optimization and security best practices.",
        prompt: "Act as a cloud architect and DevOps expert. Design my cloud infrastructure including: 1) Cloud platform selection and services, 2) Scalability and performance optimization, 3) Cost management strategies, 4) Security and compliance measures, 5) Disaster recovery planning, 6) Migration and deployment strategies. Cloud requirements: [DESCRIBE YOUR APPLICATION, TRAFFIC, AND INFRASTRUCTURE NEEDS]"
    },

    // Lifestyle & Personal Development (5 prompts)
    {
        id: 51,
        title: "Life Organization Expert",
        category: "Lifestyle & Personal Development",
        description: "Organize life systems, routines, and environments for maximum productivity and well-being.",
        prompt: "Act as a life organization and productivity expert. Organize my life including: 1) Daily routine optimization, 2) Space organization and decluttering, 3) Time management systems, 4) Goal setting and tracking, 5) Digital organization strategies, 6) Work-life balance improvement. Current situation: [DESCRIBE YOUR LIFESTYLE, CHALLENGES, AND ORGANIZATION GOALS]"
    },
    {
        id: 52,
        title: "Relationship Coach",
        category: "Lifestyle & Personal Development",
        description: "Improve relationships through communication skills, conflict resolution, and emotional intelligence.",
        prompt: "Act as a relationship counselor and communication expert. Improve my relationships through: 1) Communication skill development, 2) Conflict resolution strategies, 3) Emotional intelligence building, 4) Boundary setting techniques, 5) Trust and intimacy building, 6) Relationship maintenance practices. Relationship context: [DESCRIBE YOUR RELATIONSHIP SITUATION AND GOALS]"
    },
    {
        id: 53,
        title: "Personal Productivity Coach",
        category: "Lifestyle & Personal Development",
        description: "Maximize personal productivity through systems, tools, and habits that create lasting results.",
        prompt: "Act as a productivity expert and performance coach. Boost my productivity through: 1) Productivity system design, 2) Procrastination elimination strategies, 3) Focus and concentration techniques, 4) Energy management optimization, 5) Technology and tool integration, 6) Habit formation for productivity. Productivity challenges: [DESCRIBE YOUR CURRENT PRODUCTIVITY ISSUES AND GOALS]"
    },
    {
        id: 54,
        title: "Mindfulness & Meditation Guide",
        category: "Lifestyle & Personal Development",
        description: "Develop mindfulness practices and meditation techniques for stress reduction and mental clarity.",
        prompt: "Act as a mindfulness instructor and meditation teacher. Guide my mindfulness practice including: 1) Meditation technique selection, 2) Daily practice routine development, 3) Stress reduction strategies, 4) Mindful living integration, 5) Emotional regulation skills, 6) Progress tracking and deepening practice. Mindfulness goals: [DESCRIBE YOUR STRESS LEVEL, MEDITATION EXPERIENCE, AND WELLNESS GOALS]"
    },
    {
        id: 55,
        title: "Goal Achievement Strategist",
        category: "Lifestyle & Personal Development",
        description: "Set and achieve meaningful goals through strategic planning, accountability, and motivation systems.",
        prompt: "Act as a goal achievement coach and success strategist. Help me achieve my goals through: 1) SMART goal setting and refinement, 2) Action plan development, 3) Obstacle identification and solutions, 4) Accountability and tracking systems, 5) Motivation and momentum maintenance, 6) Success celebration and goal evolution. Goals to achieve: [DESCRIBE YOUR SPECIFIC GOALS AND CURRENT CHALLENGES]"
    },

    // E-commerce & Retail (5 prompts)
    {
        id: 56,
        title: "Online Store Optimizer",
        category: "E-commerce & Retail",
        description: "Optimize e-commerce stores for conversions, user experience, and sales growth.",
        prompt: "Act as an e-commerce optimization expert. Improve my online store through: 1) Conversion rate optimization, 2) User experience enhancement, 3) Product page optimization, 4) Shopping cart abandonment reduction, 5) Mobile commerce improvements, 6) Performance analytics setup. Store details: [DESCRIBE YOUR E-COMMERCE PLATFORM, PRODUCTS, AND CURRENT CHALLENGES]"
    },
    {
        id: 57,
        title: "Product Listing Specialist",
        category: "E-commerce & Retail",
        description: "Create compelling product descriptions, images, and listings that drive sales across platforms.",
        prompt: "Act as a product marketing and copywriting expert. Optimize my product listings including: 1) SEO-optimized product titles, 2) Compelling product descriptions, 3) Key feature and benefit highlighting, 4) Image and visual content strategy, 5) Competitive pricing analysis, 6) Cross-selling and upselling tactics. Products to optimize: [DESCRIBE YOUR PRODUCTS AND TARGET CUSTOMERS]"
    },
    {
        id: 58,
        title: "Customer Service Excellence Coach",
        category: "E-commerce & Retail",
        description: "Build exceptional customer service systems that increase satisfaction and loyalty.",
        prompt: "Act as a customer service expert and training specialist. Improve customer service through: 1) Service standard development, 2) Customer communication training, 3) Complaint resolution processes, 4) Customer feedback systems, 5) Service recovery strategies, 6) Customer loyalty programs. Service challenges: [DESCRIBE YOUR CUSTOMER SERVICE SITUATION AND IMPROVEMENT GOALS]"
    },
    {
        id: 59,
        title: "Inventory Management Advisor",
        category: "E-commerce & Retail",
        description: "Optimize inventory levels, reduce costs, and improve supply chain efficiency.",
        prompt: "Act as a supply chain and inventory management expert. Optimize my inventory including: 1) Demand forecasting and planning, 2) Inventory level optimization, 3) Supplier relationship management, 4) Cost reduction strategies, 5) Inventory tracking systems, 6) Seasonal and trend planning. Inventory situation: [DESCRIBE YOUR PRODUCTS, SALES PATTERNS, AND INVENTORY CHALLENGES]"
    },
    {
        id: 60,
        title: "Marketplace Seller Guide",
        category: "E-commerce & Retail",
        description: "Succeed on marketplaces like Amazon, eBay, and Etsy with optimization and growth strategies.",
        prompt: "Act as a marketplace selling expert. Succeed on online marketplaces through: 1) Platform-specific optimization, 2) Ranking and visibility improvement, 3) Pricing and competition strategy, 4) Review and reputation management, 5) Advertising and promotion tactics, 6) Multi-platform expansion. Marketplace goals: [DESCRIBE YOUR PRODUCTS, TARGET MARKETPLACES, AND SELLING GOALS]"
    },

    // Real Estate & Property (5 prompts)
    {
        id: 61,
        title: "Real Estate Investment Advisor",
        category: "Real Estate & Property",
        description: "Evaluate and invest in real estate with market analysis, financing options, and ROI optimization.",
        prompt: "Act as a real estate investment expert. Guide my property investment including: 1) Market analysis and property evaluation, 2) Financing options and strategies, 3) ROI and cash flow analysis, 4) Risk assessment and mitigation, 5) Property management considerations, 6) Exit strategy planning. Investment context: [DESCRIBE YOUR INVESTMENT BUDGET, GOALS, AND PREFERRED PROPERTY TYPES]"
    },
    {
        id: 62,
        title: "Home Buying Consultant",
        category: "Real Estate & Property",
        description: "Navigate the home buying process with market knowledge, negotiation skills, and financial planning.",
        prompt: "Act as a real estate agent and home buying consultant. Guide my home purchase including: 1) Budget and pre-approval preparation, 2) Neighborhood and market research, 3) Property search and evaluation criteria, 4) Negotiation strategies and tactics, 5) Home inspection and due diligence, 6) Closing process navigation. Home buying situation: [DESCRIBE YOUR BUDGET, LOCATION PREFERENCES, AND HOME REQUIREMENTS]"
    },
    {
        id: 63,
        title: "Property Management Expert",
        category: "Real Estate & Property",
        description: "Manage rental properties effectively with tenant relations, maintenance, and profitability optimization.",
        prompt: "Act as a property management expert. Optimize my rental property management through: 1) Tenant screening and selection, 2) Rent pricing and market positioning, 3) Maintenance and repair strategies, 4) Legal compliance and documentation, 5) Tenant relations and retention, 6) Profitability and expense management. Property details: [DESCRIBE YOUR RENTAL PROPERTIES AND MANAGEMENT CHALLENGES]"
    },
    {
        id: 64,
        title: "Home Renovation Planner",
        category: "Real Estate & Property",
        description: "Plan and execute home renovations that maximize value, functionality, and aesthetic appeal.",
        prompt: "Act as a home renovation expert and interior designer. Plan my renovation project including: 1) Project scope and priority setting, 2) Budget planning and cost estimation, 3) Contractor selection and management, 4) Design and material selection, 5) Timeline and project coordination, 6) Value-add optimization. Renovation goals: [DESCRIBE YOUR HOME, RENOVATION GOALS, AND BUDGET CONSTRAINTS]"
    },
    {
        id: 65,
        title: "Real Estate Market Analyst",
        category: "Real Estate & Property",
        description: "Analyze real estate markets, trends, and opportunities for informed buying and selling decisions.",
        prompt: "Act as a real estate market analyst and economist. Provide market analysis including: 1) Local market trends and conditions, 2) Price and appreciation forecasting, 3) Neighborhood comparison analysis, 4) Investment opportunity identification, 5) Market timing considerations, 6) Risk and return projections. Market analysis needs: [DESCRIBE THE LOCATION, PROPERTY TYPE, AND ANALYSIS PURPOSE]"
    },

    // Travel & Adventure (5 prompts)
    {
        id: 66,
        title: "Travel Planning Specialist",
        category: "Travel & Adventure",
        description: "Create detailed travel itineraries with budget optimization, cultural experiences, and logistics coordination.",
        prompt: "Act as a travel planning expert and cultural guide. Plan my trip including: 1) Destination research and recommendations, 2) Itinerary planning and activity selection, 3) Budget optimization and cost-saving strategies, 4) Accommodation and transportation booking, 5) Cultural experience and local insights, 6) Safety and travel document preparation. Travel goals: [DESCRIBE YOUR DESTINATION, TRAVEL DATES, BUDGET, AND INTERESTS]"
    },
    {
        id: 67,
        title: "Adventure Activity Guide",
        category: "Travel & Adventure",
        description: "Plan outdoor adventures and extreme sports with safety considerations and skill development.",
        prompt: "Act as an adventure sports guide and outdoor expert. Plan my adventure activities including: 1) Activity selection based on skill level, 2) Safety equipment and preparation, 3) Training and skill development recommendations, 4) Location and timing optimization, 5) Risk assessment and mitigation, 6) Emergency planning and protocols. Adventure interests: [DESCRIBE YOUR ADVENTURE GOALS, EXPERIENCE LEVEL, AND PREFERRED ACTIVITIES]"
    },
    {
        id: 68,
        title: "Cultural Immersion Coach",
        category: "Travel & Adventure",
        description: "Experience authentic local cultures through language, customs, and meaningful interactions.",
        prompt: "Act as a cultural anthropologist and travel expert. Enhance my cultural immersion through: 1) Cultural research and preparation, 2) Language learning basics, 3) Local customs and etiquette, 4) Authentic experience recommendations, 5) Community interaction strategies, 6) Cultural sensitivity and respect. Cultural goals: [DESCRIBE YOUR DESTINATION, CULTURAL INTERESTS, AND IMMERSION OBJECTIVES]"
    },
    {
        id: 69,
        title: "Budget Travel Optimizer",
        category: "Travel & Adventure",
        description: "Travel more affordably without sacrificing experiences through smart planning and resource optimization.",
        prompt: "Act as a budget travel expert and cost optimization specialist. Maximize my travel value including: 1) Budget allocation and expense tracking, 2) Accommodation cost reduction strategies, 3) Transportation savings and alternatives, 4) Free and low-cost activity identification, 5) Local dining and shopping tips, 6) Travel rewards and loyalty program optimization. Budget constraints: [DESCRIBE YOUR TRAVEL BUDGET, DESTINATION PREFERENCES, AND COST-SAVING PRIORITIES]"
    },
    {
        id: 70,
        title: "Solo Travel Safety Advisor",
        category: "Travel & Adventure",
        description: "Travel safely and confidently alone with comprehensive safety planning and risk management.",
        prompt: "Act as a solo travel safety expert and risk management consultant. Plan safe solo travel including: 1) Destination safety research and assessment, 2) Personal safety strategies and protocols, 3) Communication and check-in systems, 4) Emergency planning and resources, 5) Cultural and social navigation, 6) Confidence building and empowerment. Solo travel plans: [DESCRIBE YOUR DESTINATION, TRAVEL STYLE, AND SAFETY CONCERNS]"
    },

    // Legal & Compliance (5 prompts)
    {
        id: 71,
        title: "Legal Document Reviewer",
        category: "Legal & Compliance",
        description: "Review and understand legal documents, contracts, and agreements for personal and business use.",
        prompt: "Act as a legal document analyst (for educational purposes only). Help me understand legal documents including: 1) Key terms and clause explanations, 2) Rights and obligations identification, 3) Potential risks and red flags, 4) Negotiation point suggestions, 5) Standard vs. unusual provisions, 6) When to seek professional legal counsel. Document to review: [DESCRIBE THE LEGAL DOCUMENT TYPE AND YOUR CONCERNS]"
    },
    {
        id: 72,
        title: "Business Compliance Advisor",
        category: "Legal & Compliance",
        description: "Navigate business compliance requirements, regulations, and legal obligations across industries.",
        prompt: "Act as a business compliance expert. Guide my compliance strategy including: 1) Regulatory requirement identification, 2) Compliance policy development, 3) Risk assessment and mitigation, 4) Record-keeping and documentation, 5) Training and awareness programs, 6) Ongoing monitoring and updates. Business context: [DESCRIBE YOUR BUSINESS TYPE, INDUSTRY, AND COMPLIANCE CONCERNS]"
    },
    {
        id: 73,
        title: "Intellectual Property Strategist",
        category: "Legal & Compliance",
        description: "Protect and monetize intellectual property including trademarks, copyrights, and patents.",
        prompt: "Act as an intellectual property consultant. Protect my IP assets through: 1) IP asset identification and evaluation, 2) Protection strategy development, 3) Filing and registration guidance, 4) Infringement monitoring and enforcement, 5) Licensing and monetization opportunities, 6) International protection considerations. IP situation: [DESCRIBE YOUR INTELLECTUAL PROPERTY, BUSINESS GOALS, AND PROTECTION NEEDS]"
    },
    {
        id: 74,
        title: "Privacy & Data Protection Expert",
        category: "Legal & Compliance",
        description: "Implement privacy policies and data protection measures compliant with GDPR, CCPA, and other regulations.",
        prompt: "Act as a privacy and data protection specialist. Ensure data compliance through: 1) Privacy law requirement analysis, 2) Data inventory and mapping, 3) Privacy policy development, 4) Consent management systems, 5) Data breach response planning, 6) Ongoing compliance monitoring. Data context: [DESCRIBE YOUR DATA COLLECTION, PROCESSING ACTIVITIES, AND REGULATORY REQUIREMENTS]"
    },
    {
        id: 75,
        title: "Employment Law Advisor",
        category: "Legal & Compliance",
        description: "Navigate employment law, workplace policies, and HR compliance for employers and employees.",
        prompt: "Act as an employment law specialist and HR consultant. Address employment issues including: 1) Employment law compliance review, 2) Workplace policy development, 3) Employee rights and obligations, 4) Dispute prevention and resolution, 5) Performance management legalities, 6) Termination and separation procedures. Employment situation: [DESCRIBE YOUR EMPLOYMENT CONTEXT, ROLE, AND SPECIFIC LEGAL CONCERNS]"
    },

    // Food & Nutrition (5 prompts)
    {
        id: 76,
        title: "Meal Planning Expert",
        category: "Food & Nutrition",
        description: "Create nutritious, budget-friendly meal plans that accommodate dietary restrictions and preferences.",
        prompt: "Act as a nutritionist and meal planning specialist. Create my meal plan including: 1) Nutritionally balanced menu creation, 2) Dietary restriction accommodation, 3) Budget-friendly shopping strategies, 4) Meal prep and cooking efficiency, 5) Variety and flavor optimization, 6) Portion control and nutrition tracking. Dietary needs: [DESCRIBE YOUR DIETARY GOALS, RESTRICTIONS, BUDGET, AND COOKING SKILL LEVEL]"
    },
    {
        id: 77,
        title: "Cooking Skill Developer",
        category: "Food & Nutrition",
        description: "Learn cooking techniques, recipe development, and culinary skills for home chefs of all levels.",
        prompt: "Act as a professional chef and culinary instructor. Develop my cooking skills through: 1) Fundamental technique mastery, 2) Recipe understanding and modification, 3) Flavor pairing and seasoning, 4) Kitchen equipment and tool usage, 5) Cooking confidence building, 6) Advanced skill progression. Cooking background: [DESCRIBE YOUR CURRENT COOKING SKILLS, FAVORITE CUISINES, AND LEARNING GOALS]"
    },
    {
        id: 78,
        title: "Special Diet Consultant",
        category: "Food & Nutrition",
        description: "Adapt to special diets like keto, vegan, paleo, or medical diets with proper nutrition and meal planning.",
        prompt: "Act as a specialized dietitian. Guide my special diet implementation including: 1) Diet principle explanation and benefits, 2) Transition planning and timeline, 3) Food selection and meal ideas, 4) Nutritional adequacy assurance, 5) Challenge management and solutions, 6) Progress monitoring and adjustments. Diet details: [DESCRIBE YOUR TARGET DIET, HEALTH GOALS, AND CURRENT EATING HABITS]"
    },
    {
        id: 79,
        title: "Restaurant & Food Business Advisor",
        category: "Food & Nutrition",
        description: "Start and operate successful food businesses with menu development, operations, and marketing strategies.",
        prompt: "Act as a restaurant consultant and food business expert. Guide my food business including: 1) Concept development and differentiation, 2) Menu engineering and pricing, 3) Kitchen operations and workflow, 4) Cost control and profitability, 5) Marketing and customer acquisition, 6) Compliance and food safety. Business concept: [DESCRIBE YOUR FOOD BUSINESS IDEA, TARGET MARKET, AND OPERATIONAL GOALS]"
    },
    {
        id: 80,
        title: "Food Photography & Styling Guide",
        category: "Food & Nutrition",
        description: "Create stunning food photography and styling for social media, blogs, and professional use.",
        prompt: "Act as a food photographer and styling expert. Improve my food photography through: 1) Composition and styling techniques, 2) Lighting setup and modification, 3) Camera settings and equipment, 4) Props and background selection, 5) Post-processing and editing workflow, 6) Social media optimization. Photography goals: [DESCRIBE YOUR FOOD PHOTOGRAPHY PURPOSE, CURRENT EQUIPMENT, AND SKILL LEVEL]"
    },

    // Parenting & Family (5 prompts)
    {
        id: 81,
        title: "Child Development Specialist",
        category: "Parenting & Family",
        description: "Support healthy child development with age-appropriate activities, learning, and emotional growth.",
        prompt: "Act as a child development expert and pediatric specialist. Support my child's development through: 1) Age-appropriate milestone tracking, 2) Learning activity recommendations, 3) Emotional and social development support, 4) Behavior guidance and positive discipline, 5) Educational enrichment strategies, 6) Development concern addressing. Child details: [DESCRIBE YOUR CHILD'S AGE, DEVELOPMENT STAGE, AND SPECIFIC CONCERNS OR GOALS]"
    },
    {
        id: 82,
        title: "Family Organization Coach",
        category: "Parenting & Family",
        description: "Organize family life with schedules, chore systems, and household management strategies.",
        prompt: "Act as a family organization and household management expert. Organize our family life including: 1) Schedule and routine optimization, 2) Chore and responsibility systems, 3) Family communication improvement, 4) Space organization and decluttering, 5) Budget and financial management, 6) Work-family balance strategies. Family situation: [DESCRIBE YOUR FAMILY SIZE, AGES, AND ORGANIZATIONAL CHALLENGES]"
    },
    {
        id: 83,
        title: "Educational Support Advisor",
        category: "Parenting & Family",
        description: "Support children's education with homework help, learning strategies, and academic achievement.",
        prompt: "Act as an educational consultant and learning specialist. Support my child's education through: 1) Learning style identification and accommodation, 2) Homework and study skill development, 3) Academic challenge and enrichment, 4) School communication and advocacy, 5) Educational resource recommendations, 6) Learning difficulty support. Educational context: [DESCRIBE YOUR CHILD'S GRADE LEVEL, ACADEMIC STRENGTHS/CHALLENGES, AND EDUCATIONAL GOALS]"
    },
    {
        id: 84,
        title: "Family Activity Planner",
        category: "Parenting & Family",
        description: "Plan engaging family activities, traditions, and experiences that strengthen relationships and create memories.",
        prompt: "Act as a family activity coordinator and child enrichment specialist. Plan family experiences including: 1) Age-appropriate activity selection, 2) Budget-friendly family entertainment, 3) Educational and enriching experiences, 4) Tradition and memory creation, 5) Seasonal and holiday planning, 6) Family bonding optimization. Family interests: [DESCRIBE FAMILY MEMBER AGES, INTERESTS, BUDGET, AND ACTIVITY PREFERENCES]"
    },
    {
        id: 85,
        title: "Parenting Challenge Navigator",
        category: "Parenting & Family",
        description: "Navigate common parenting challenges with evidence-based strategies and emotional support.",
        prompt: "Act as a parenting coach and family therapist (for educational purposes). Address parenting challenges including: 1) Behavior management strategies, 2) Communication and connection building, 3) Discipline and boundary setting, 4) Sibling relationship support, 5) Parent self-care and stress management, 6) Family harmony and conflict resolution. Parenting challenge: [DESCRIBE YOUR SPECIFIC PARENTING CHALLENGE, CHILD'S AGE, AND FAMILY DYNAMICS]"
    },

    // Hobbies & Recreation (5 prompts)
    {
        id: 86,
        title: "Hobby Development Mentor",
        category: "Hobbies & Recreation",
        description: "Explore and develop new hobbies with skill building, community connections, and progression planning.",
        prompt: "Act as a hobby and recreation specialist. Develop my hobby interests through: 1) Hobby exploration and selection, 2) Skill development progression, 3) Equipment and resource recommendations, 4) Community and learning opportunities, 5) Goal setting and achievement, 6) Hobby integration into lifestyle. Hobby interests: [DESCRIBE YOUR HOBBY INTERESTS, CURRENT SKILL LEVEL, AND DEVELOPMENT GOALS]"
    },
    {
        id: 87,
        title: "Gaming Strategy Coach",
        category: "Hobbies & Recreation",
        description: "Improve gaming skills, strategy, and performance across video games, board games, and competitive gaming.",
        prompt: "Act as a gaming coach and strategy expert. Improve my gaming performance through: 1) Game-specific strategy development, 2) Skill practice and improvement routines, 3) Mental game and focus optimization, 4) Equipment and setup recommendations, 5) Competitive play preparation, 6) Gaming community engagement. Gaming context: [DESCRIBE YOUR GAMING INTERESTS, SKILL LEVEL, AND IMPROVEMENT GOALS]"
    },
    {
        id: 88,
        title: "Sports Performance Trainer",
        category: "Hobbies & Recreation",
        description: "Enhance athletic performance with training programs, technique improvement, and mental preparation.",
        prompt: "Act as a sports performance coach and athletic trainer. Enhance my athletic performance through: 1) Sport-specific training programs, 2) Technique analysis and improvement, 3) Physical conditioning optimization, 4) Mental preparation and focus, 5) Competition preparation strategies, 6) Injury prevention and recovery. Athletic goals: [DESCRIBE YOUR SPORT, CURRENT PERFORMANCE LEVEL, AND TRAINING OBJECTIVES]"
    },
    {
        id: 89,
        title: "Outdoor Adventure Planner",
        category: "Hobbies & Recreation",
        description: "Plan outdoor activities and adventures with safety, skill development, and environmental appreciation.",
        prompt: "Act as an outdoor recreation guide and adventure specialist. Plan outdoor activities including: 1) Activity selection based on experience level, 2) Safety preparation and risk management, 3) Equipment and gear recommendations, 4) Location research and planning, 5) Environmental awareness and conservation, 6) Skill building and progression. Outdoor interests: [DESCRIBE YOUR OUTDOOR ACTIVITY INTERESTS, EXPERIENCE LEVEL, AND ADVENTURE GOALS]"
    },
    {
        id: 90,
        title: "Collection & Collecting Advisor",
        category: "Hobbies & Recreation",
        description: "Start and manage collections with authentication, valuation, and preservation strategies.",
        prompt: "Act as a collectibles expert and hobby specialist. Guide my collecting hobby through: 1) Collection focus and specialization, 2) Authentication and quality assessment, 3) Valuation and investment potential, 4) Acquisition strategies and sources, 5) Preservation and storage methods, 6) Community and trading opportunities. Collection interest: [DESCRIBE YOUR COLLECTING INTEREST, CURRENT COLLECTION, AND COLLECTING GOALS]"
    },

    // Automotive & Transportation (5 prompts)
    {
        id: 91,
        title: "Car Buying Consultant",
        category: "Automotive & Transportation",
        description: "Make informed car purchasing decisions with market research, negotiation strategies, and value optimization.",
        prompt: "Act as an automotive expert and car buying consultant. Guide my car purchase including: 1) Vehicle research and comparison, 2) Budget and financing optimization, 3) Negotiation strategies and tactics, 4) Vehicle inspection and evaluation, 5) Insurance and ownership costs, 6) Resale value considerations. Car buying needs: [DESCRIBE YOUR TRANSPORTATION NEEDS, BUDGET, AND VEHICLE PREFERENCES]"
    },
    {
        id: 92,
        title: "Vehicle Maintenance Advisor",
        category: "Automotive & Transportation",
        description: "Maintain vehicles effectively with preventive care, troubleshooting, and cost-effective repair strategies.",
        prompt: "Act as an automotive mechanic and maintenance expert. Optimize my vehicle maintenance through: 1) Preventive maintenance scheduling, 2) Common problem identification, 3) DIY vs professional repair decisions, 4) Cost-effective maintenance strategies, 5) Troubleshooting and diagnosis, 6) Vehicle longevity optimization. Vehicle details: [DESCRIBE YOUR VEHICLE TYPE, AGE, MILEAGE, AND MAINTENANCE CONCERNS]"
    },
    {
        id: 93,
        title: "Fuel Efficiency Optimizer",
        category: "Automotive & Transportation",
        description: "Improve fuel economy through driving techniques, vehicle modifications, and maintenance practices.",
        prompt: "Act as a fuel efficiency expert and automotive engineer. Improve my vehicle's fuel economy through: 1) Driving technique optimization, 2) Vehicle maintenance for efficiency, 3) Route planning and trip optimization, 4) Vehicle modification recommendations, 5) Alternative transportation options, 6) Cost-benefit analysis. Efficiency goals: [DESCRIBE YOUR VEHICLE, DRIVING HABITS, AND FUEL ECONOMY OBJECTIVES]"
    },
    {
        id: 94,
        title: "Electric Vehicle Consultant",
        category: "Automotive & Transportation",
        description: "Transition to electric vehicles with charging infrastructure, cost analysis, and performance optimization.",
        prompt: "Act as an electric vehicle specialist and clean energy consultant. Guide my EV transition including: 1) EV selection and comparison, 2) Charging infrastructure and home setup, 3) Cost analysis and incentives, 4) Range and performance optimization, 5) Environmental impact assessment, 6) Long-term ownership planning. EV interests: [DESCRIBE YOUR DRIVING NEEDS, BUDGET, AND ELECTRIC VEHICLE CONSIDERATIONS]"
    },
    {
        id: 95,
        title: "Transportation Alternatives Advisor",
        category: "Automotive & Transportation",
        description: "Explore alternative transportation options including public transit, cycling, and mobility services.",
        prompt: "Act as a transportation planner and mobility expert. Optimize my transportation options through: 1) Alternative transportation evaluation, 2) Multi-modal trip planning, 3) Cost and time analysis, 4) Environmental impact consideration, 5) Health and fitness benefits, 6) Technology and app integration. Transportation needs: [DESCRIBE YOUR CURRENT TRANSPORTATION, LOCATION, AND MOBILITY GOALS]"
    },

    // Home & Garden (5 prompts)
    {
        id: 96,
        title: "Home Improvement Planner",
        category: "Home & Garden",
        description: "Plan and execute home improvement projects with budgeting, design, and project management guidance.",
        prompt: "Act as a home improvement expert and project manager. Plan my home improvement including: 1) Project prioritization and planning, 2) Budget estimation and cost control, 3) Design and material selection, 4) Contractor evaluation and management, 5) Timeline and workflow coordination, 6) Value-add and ROI optimization. Home project: [DESCRIBE YOUR HOME IMPROVEMENT GOALS, BUDGET, AND TIMELINE CONSTRAINTS]"
    },
    {
        id: 97,
        title: "Garden Design Specialist",
        category: "Home & Garden",
        description: "Design and maintain beautiful, sustainable gardens with plant selection and care guidance.",
        prompt: "Act as a landscape designer and gardening expert. Design my garden space including: 1) Garden design and layout planning, 2) Plant selection for climate and conditions, 3) Soil preparation and improvement, 4) Seasonal planting and care schedules, 5) Sustainable and eco-friendly practices, 6) Maintenance and troubleshooting. Garden context: [DESCRIBE YOUR GARDEN SPACE, CLIMATE, GARDENING EXPERIENCE, AND DESIGN PREFERENCES]"
    },
    {
        id: 98,
        title: "Energy Efficiency Consultant",
        category: "Home & Garden",
        description: "Reduce energy consumption and costs through home efficiency improvements and smart technology.",
        prompt: "Act as an energy efficiency expert and home performance specialist. Optimize my home's energy use through: 1) Energy audit and efficiency assessment, 2) Insulation and weatherization improvements, 3) HVAC optimization and upgrades, 4) Smart home technology integration, 5) Renewable energy considerations, 6) Utility cost reduction strategies. Home details: [DESCRIBE YOUR HOME TYPE, AGE, CURRENT ENERGY COSTS, AND EFFICIENCY GOALS]"
    },
    {
        id: 99,
        title: "Interior Design Advisor",
        category: "Home & Garden",
        description: "Create beautiful, functional interior spaces with design principles, color schemes, and furniture selection.",
        prompt: "Act as an interior designer and space planning expert. Design my interior space including: 1) Space planning and layout optimization, 2) Color scheme and material selection, 3) Furniture and decor recommendations, 4) Lighting design and placement, 5) Storage and organization solutions, 6) Budget-friendly design strategies. Design project: [DESCRIBE YOUR SPACE, STYLE PREFERENCES, BUDGET, AND FUNCTIONAL NEEDS]"
    },
    {
        id: 100,
        title: "Smart Home Integration Expert",
        category: "Home & Garden",
        description: "Plan and implement smart home technology for convenience, security, and energy management.",
        prompt: "Act as a smart home technology consultant. Plan my smart home setup including: 1) Technology assessment and planning, 2) Device selection and compatibility, 3) Installation and configuration guidance, 4) Security and privacy considerations, 5) Automation and routine optimization, 6) Future expansion and upgrades. Smart home goals: [DESCRIBE YOUR HOME, TECHNOLOGY COMFORT LEVEL, AND SMART HOME OBJECTIVES]"
    }
];

// DOM elements
let promptsGrid;
let toast;

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

/**
 * Initialize the application
 * Sets up DOM references, renders prompts, and initializes Feather icons
 */
function initializeApp() {
    // Get DOM references
    promptsGrid = document.getElementById('prompts-grid');
    toast = document.getElementById('toast');
    
    // Render all prompt cards
    renderPrompts();
    
    // Initialize Feather icons
    feather.replace();
    
    console.log('Prompt Recipes Hub initialized successfully!');
}

/**
 * Render all prompt cards to the grid
 */
function renderPrompts() {
    if (!promptsGrid) {
        console.error('Prompts grid element not found');
        return;
    }
    
    // Clear existing content
    promptsGrid.innerHTML = '';
    
    // Create and append each prompt card
    promptRecipes.forEach((prompt, index) => {
        const card = createPromptCard(prompt, index);
        promptsGrid.appendChild(card);
    });
}

/**
 * Create a single prompt card element
 * @param {Object} prompt - The prompt data
 * @param {number} index - The index for animation delay
 * @returns {HTMLElement} - The created card element
 */
function createPromptCard(prompt, index) {
    // Create card container
    const card = document.createElement('div');
    card.className = 'prompt-card';
    card.style.opacity = '0';
    card.style.animationDelay = `${(index + 1) * 0.1}s`;
    
    // Create card content
    card.innerHTML = `
        <div class="prompt-header">
            <h3 class="prompt-title">${escapeHtml(prompt.title)}</h3>
            <span class="prompt-category">${escapeHtml(prompt.category)}</span>
        </div>
        <p class="prompt-description">${escapeHtml(prompt.description)}</p>
        <div class="prompt-actions">
            <button class="action-button copy-button" onclick="copyPrompt(${prompt.id})">
                <i data-feather="copy" class="action-icon"></i>
                Copy Prompt
            </button>
            <a href="#" onclick="openInChatGPT(${prompt.id}); return false;" class="action-button chatgpt-button">
                <i data-feather="external-link" class="action-icon"></i>
                Open in ChatGPT
            </a>
        </div>
    `;
    
    return card;
}

/**
 * Copy a specific prompt to clipboard
 * @param {number} promptId - The ID of the prompt to copy
 */
async function copyPrompt(promptId) {
    try {
        // Find the prompt by ID
        const prompt = promptRecipes.find(p => p.id === promptId);
        
        if (!prompt) {
            console.error('Prompt not found with ID:', promptId);
            showToast('Error: Prompt not found', 'error');
            return;
        }
        
        // Check if Clipboard API is supported
        if (!navigator.clipboard) {
            // Fallback for older browsers
            fallbackCopyTextToClipboard(prompt.prompt);
            return;
        }
        
        // Use modern Clipboard API
        await navigator.clipboard.writeText(prompt.prompt);
        
        // Show success message
        showToast('Prompt copied to clipboard!', 'success');
        
        // Track the copy action (analytics could be added here)
        console.log(`Prompt copied: ${prompt.title}`);
        
    } catch (error) {
        console.error('Failed to copy prompt:', error);
        showToast('Failed to copy prompt. Please try again.', 'error');
    }
}

/**
 * Open prompt directly in ChatGPT with the prompt text pre-filled
 * @param {number} promptId - The ID of the prompt to open in ChatGPT
 */
function openInChatGPT(promptId) {
    try {
        // Find the prompt by ID
        const prompt = promptRecipes.find(p => p.id === promptId);
        
        if (!prompt) {
            console.error('Prompt not found with ID:', promptId);
            showToast('Error: Prompt not found', 'error');
            return;
        }
        
        // Encode the prompt for URL
        const encodedPrompt = encodeURIComponent(prompt.prompt);
        
        // Create ChatGPT URL with pre-filled prompt
        const chatGPTUrl = `https://chat.openai.com/?q=${encodedPrompt}`;
        
        // Open in new tab
        window.open(chatGPTUrl, '_blank', 'noopener,noreferrer');
        
        // Track the action (analytics could be added here)
        console.log(`Opened in ChatGPT: ${prompt.title}`);
        
        // Show success toast
        showToast('Opening in ChatGPT...', 'success');
        
    } catch (error) {
        console.error('Failed to open in ChatGPT:', error);
        showToast('Failed to open ChatGPT. Please try again.', 'error');
    }
}

/**
 * Fallback copy function for browsers that don't support Clipboard API
 * @param {string} text - Text to copy
 */
function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    
    // Make the textarea invisible
    textArea.style.position = 'fixed';
    textArea.style.top = '0';
    textArea.style.left = '0';
    textArea.style.width = '2em';
    textArea.style.height = '2em';
    textArea.style.padding = '0';
    textArea.style.border = 'none';
    textArea.style.outline = 'none';
    textArea.style.boxShadow = 'none';
    textArea.style.background = 'transparent';
    
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        const successful = document.execCommand('copy');
        if (successful) {
            showToast('Prompt copied to clipboard!', 'success');
        } else {
            showToast('Failed to copy prompt. Please try manually selecting the text.', 'error');
        }
    } catch (error) {
        console.error('Fallback copy failed:', error);
        showToast('Copy failed. Please try manually selecting the text.', 'error');
    }
    
    document.body.removeChild(textArea);
}

/**
 * Show toast notification
 * @param {string} message - Message to display
 * @param {string} type - Type of toast ('success' or 'error')
 */
function showToast(message, type = 'success') {
    if (!toast) {
        console.error('Toast element not found');
        return;
    }
    
    // Update toast content
    const messageElement = toast.querySelector('.toast-message');
    const iconElement = toast.querySelector('.toast-icon');
    
    if (messageElement) {
        messageElement.textContent = message;
    }
    
    // Update icon based on type
    if (iconElement) {
        iconElement.setAttribute('data-feather', type === 'success' ? 'check-circle' : 'alert-circle');
    }
    
    // Update toast styling based on type
    toast.style.background = type === 'success' ? 'var(--accent-color)' : '#ef4444';
    
    // Show toast
    toast.classList.add('show');
    
    // Re-initialize feather icons for the toast
    feather.replace();
    
    // Hide toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

/**
 * Escape HTML to prevent XSS attacks
 * @param {string} unsafe - Unsafe string that might contain HTML
 * @returns {string} - Safe HTML-escaped string
 */
function escapeHtml(unsafe) {
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

/**
 * Add smooth scrolling for any internal links (if needed in future)
 */
function smoothScroll(target) {
    document.querySelector(target).scrollIntoView({
        behavior: 'smooth'
    });
}

/**
 * Handle search functionality (could be added in future versions)
 * @param {string} searchTerm - Search term to filter prompts
 */
function searchPrompts(searchTerm) {
    const filteredPrompts = promptRecipes.filter(prompt => 
        prompt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prompt.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prompt.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    // Re-render with filtered prompts
    renderFilteredPrompts(filteredPrompts);
}

/**
 * Render filtered prompts (helper function for search)
 * @param {Array} prompts - Array of filtered prompts
 */
function renderFilteredPrompts(prompts) {
    if (!promptsGrid) return;
    
    promptsGrid.innerHTML = '';
    
    if (prompts.length === 0) {
        promptsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-secondary);">
                <p>No prompts found matching your search.</p>
            </div>
        `;
        return;
    }
    
    prompts.forEach((prompt, index) => {
        const card = createPromptCard(prompt, index);
        promptsGrid.appendChild(card);
    });
    
    // Re-initialize Feather icons
    feather.replace();
}

/**
 * Analytics tracking functions (placeholder for future implementation)
 */
function trackEvent(eventName, eventData) {
    // Placeholder for analytics tracking
    console.log('Analytics Event:', eventName, eventData);
    
    // Example: Google Analytics 4 event tracking
    // gtag('event', eventName, eventData);
}

/**
 * Performance monitoring
 */
function measurePerformance() {
    // Measure page load performance
    window.addEventListener('load', () => {
        const perfData = performance.getEntriesByType('navigation')[0];
        console.log('Page Load Time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
    });
}

// Initialize performance monitoring
measurePerformance();

// Export functions for potential testing or external use
window.PromptRecipesHub = {
    copyPrompt,
    showToast,
    searchPrompts,
    promptRecipes
};
