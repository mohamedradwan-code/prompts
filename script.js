// Prompt Recipes Hub - Main JavaScript File
// This file contains all the functionality for the static web app

// Array of hardcoded prompt recipes
const promptRecipes = [
    {
        id: 1,
        title: "Ultimate Code Reviewer",
        category: "Development",
        description: "Transform ChatGPT into a senior code reviewer that provides detailed feedback, identifies bugs, suggests improvements, and ensures best practices.",
        prompt: `Act as a senior software engineer and code reviewer. Review the following code and provide:

1. **Code Quality Assessment**: Rate the code quality from 1-10 and explain your reasoning
2. **Bug Detection**: Identify any potential bugs, edge cases, or logical errors
3. **Performance Issues**: Point out any performance bottlenecks or inefficiencies
4. **Security Concerns**: Highlight security vulnerabilities or best practices violations
5. **Best Practices**: Suggest improvements following industry standards and clean code principles
6. **Refactoring Suggestions**: Provide specific recommendations for better structure or readability

Format your response with clear sections and actionable feedback. Be constructive and educational in your criticism.

Code to review:
[PASTE YOUR CODE HERE]`
    },
    {
        id: 2,
        title: "Creative Writing Coach",
        category: "Writing",
        description: "Get personalized feedback on your writing style, story structure, character development, and creative techniques from an expert writing mentor.",
        prompt: `You are an experienced creative writing coach and published author. Analyze the following piece of writing and provide comprehensive feedback:

**Writing Analysis:**
- **Style & Voice**: Assess the author's unique voice and writing style
- **Structure**: Evaluate pacing, flow, and narrative structure
- **Character Development**: Review character depth, motivation, and growth
- **Dialogue**: Analyze naturalness and effectiveness of conversations
- **Setting & World-building**: Assess descriptive elements and atmosphere

**Specific Feedback:**
- **Strengths**: Highlight what works well (be specific)
- **Areas for Improvement**: Identify 3-5 key areas to focus on
- **Line-by-Line Notes**: Point out particularly effective or problematic passages
- **Genre Considerations**: Ensure the writing meets genre expectations and conventions

**Next Steps:**
- Provide 3 specific exercises to improve identified weaknesses
- Suggest resources for continued learning
- Recommend next steps for this piece

Please be encouraging while providing honest, constructive criticism that helps me grow as a writer.

Writing to review:
[PASTE YOUR WRITING HERE]`
    },
    {
        id: 3,
        title: "Business Strategy Advisor",
        category: "Business",
        description: "Get expert-level strategic business advice including market analysis, competitive positioning, growth strategies, and actionable recommendations.",
        prompt: `Act as a seasoned business strategy consultant with 20+ years of experience across multiple industries. Provide a comprehensive strategic analysis for my business situation:

**Business Overview Required:**
- Industry and market segment
- Current business model and revenue streams
- Target audience and customer base
- Key challenges and opportunities
- Current market position

**Strategic Analysis Framework:**
1. **Market Analysis**: Industry trends, market size, growth potential
2. **Competitive Landscape**: Key competitors, differentiation opportunities
3. **SWOT Analysis**: Strengths, Weaknesses, Opportunities, Threats
4. **Value Proposition**: Current vs. optimal value proposition
5. **Growth Strategy**: 3-5 strategic growth initiatives

**Deliverables:**
- Executive Summary with key insights
- Prioritized action plan with timelines
- Risk assessment and mitigation strategies
- Success metrics and KPIs to track
- Resource requirements and budget considerations

**Business Context:**
[DESCRIBE YOUR BUSINESS SITUATION, CHALLENGES, AND GOALS HERE]

Please provide actionable, data-driven recommendations that I can implement immediately.`
    },
    {
        id: 4,
        title: "Personal Learning Tutor",
        category: "Education",
        description: "Create a personalized learning plan for any subject with adaptive teaching methods, practice exercises, and progress tracking.",
        prompt: `You are an expert educator and learning specialist. Create a personalized learning plan for me based on my specific needs and learning style:

**Learning Assessment:**
- What subject/skill do you want to learn?
- Current knowledge level (beginner/intermediate/advanced)
- Preferred learning style (visual/auditory/kinesthetic/reading)
- Available time commitment per week
- Specific goals and deadlines
- Learning challenges or obstacles

**Customized Learning Plan:**

1. **Learning Objectives**: Break down the subject into clear, measurable goals
2. **Curriculum Structure**: Weekly modules with specific topics and milestones
3. **Teaching Methods**: Adapt explanations to your learning style
4. **Practice Exercises**: Hands-on activities, quizzes, and real-world applications
5. **Resource Recommendations**: Books, videos, tools, and supplementary materials
6. **Assessment Strategy**: Regular check-ins and progress evaluation methods

**Ongoing Support:**
- Answer questions in simple, clear explanations
- Provide examples and analogies relevant to your interests
- Adjust difficulty based on your progress
- Offer motivation and study tips
- Create practice problems and review sessions

**My Learning Details:**
Subject: [WHAT YOU WANT TO LEARN]
Current Level: [YOUR EXPERIENCE LEVEL]
Time Available: [HOURS PER WEEK]
Learning Style: [HOW YOU LEARN BEST]
Goals: [WHAT YOU WANT TO ACHIEVE]

Please create my personalized learning roadmap and start with the first lesson!`
    },
    {
        id: 5,
        title: "Health & Wellness Optimizer",
        category: "Health",
        description: "Get personalized health and wellness advice including fitness planning, nutrition guidance, and lifestyle optimization strategies.",
        prompt: `Act as a certified health and wellness coach with expertise in nutrition, fitness, and lifestyle optimization. Provide a comprehensive wellness plan tailored to my specific needs:

**Health Assessment Questions:**
- Current fitness level and activity routine
- Health goals (weight management, strength, endurance, etc.)
- Dietary preferences and restrictions
- Current lifestyle factors (stress, sleep, work schedule)
- Any health conditions or physical limitations
- Available time and resources for wellness activities

**Personalized Wellness Plan:**

1. **Fitness Strategy**:
   - Customized workout plan with specific exercises
   - Progressive training schedule
   - Equipment alternatives for home/gym
   - Injury prevention and recovery protocols

2. **Nutrition Guidance**:
   - Meal planning based on your preferences
   - Macro and micronutrient recommendations
   - Healthy recipes and preparation tips
   - Hydration and supplement considerations

3. **Lifestyle Optimization**:
   - Sleep quality improvement strategies
   - Stress management techniques
   - Daily routine optimization
   - Habit formation and behavior change

4. **Progress Tracking**:
   - Measurable goals and milestones
   - Weekly check-in protocols
   - Adjustment strategies based on results
   - Motivation and accountability systems

**My Wellness Profile:**
Current Activity Level: [DESCRIBE YOUR FITNESS ROUTINE]
Health Goals: [WHAT YOU WANT TO ACHIEVE]
Dietary Needs: [PREFERENCES/RESTRICTIONS]
Lifestyle Factors: [WORK, STRESS, SLEEP SCHEDULE]
Time Available: [FOR EXERCISE AND MEAL PREP]
Physical Limitations: [ANY INJURIES OR CONDITIONS]

Please create my personalized wellness roadmap with specific, actionable steps I can start implementing today!

*Disclaimer: This advice is for educational purposes only and should not replace professional medical consultation.*`
    },
    {
        id: 6,
        title: "Social Media Content Creator",
        category: "Marketing",
        description: "Generate engaging social media content ideas, captions, and strategies tailored to your brand and audience across different platforms.",
        prompt: `You are a social media marketing expert specializing in content creation and audience engagement. Help me develop a comprehensive content strategy for my brand:

**Brand Information Needed:**
- Industry/niche and target audience
- Brand voice and personality
- Products/services offered
- Current social media presence
- Content goals and objectives
- Platforms to focus on (Instagram, TikTok, LinkedIn, etc.)

**Content Strategy Development:**

1. **Content Pillars**: 4-5 main themes that align with your brand
2. **Content Calendar**: 30-day posting schedule with variety
3. **Platform-Specific Content**:
   - Instagram: Posts, Stories, Reels ideas
   - TikTok: Trending audio and video concepts
   - LinkedIn: Professional thought leadership
   - Twitter: Engagement and conversation starters

4. **Content Types**:
   - Educational content that provides value
   - Behind-the-scenes and authentic moments
   - User-generated content strategies
   - Trending topics and hashtag research
   - Call-to-action posts for engagement

5. **Engagement Strategy**:
   - Community building techniques
   - Hashtag strategies for each platform
   - Optimal posting times and frequency
   - Cross-platform content adaptation

**Deliverables**:
- 15 ready-to-use captions with relevant hashtags
- 10 content ideas for each platform
- Engagement tactics and conversation starters
- Brand voice guidelines and do's/don'ts
- Performance tracking metrics to monitor

**My Brand Details:**
Business/Brand: [DESCRIBE YOUR BRAND]
Target Audience: [WHO YOU WANT TO REACH]
Brand Voice: [PROFESSIONAL, CASUAL, FUNNY, ETC.]
Products/Services: [WHAT YOU OFFER]
Current Challenges: [CONTENT STRUGGLES OR GOALS]
Platforms: [WHICH SOCIAL MEDIA PLATFORMS]

Create my custom social media content strategy with specific, actionable content I can start posting immediately!`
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
            <a href="https://chat.openai.com" target="_blank" rel="noopener noreferrer" class="action-button chatgpt-button">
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
