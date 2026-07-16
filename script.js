/**
 * Kids Story Teller - Frontend Core System Architecture
 * Powered by pure vanilla JavaScript & modern asynchronous operations.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Application Global Configurations
    const API_BASE_URL = 'https://sl8khsz36l.execute-api.ap-south-1.amazonaws.com';

    // Core Application State Store
    let state = {
        stories: [],
        filterKeyword: '',
        pollingIntervalId: null,
        targetStoryId: null,
        pollingAttempts: 0
    };

    // DOM Element Declarations
    const storyForm = document.getElementById('story-form');
    const formFieldset = document.getElementById('form-fieldset');
    const titleInput = document.getElementById('story-title');
    const contentInput = document.getElementById('story-content');
    const currentCharCount = document.getElementById('current-char');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = document.getElementById('submit-btn-text');
    const btnSpinner = document.getElementById('submit-btn-spinner');
    const spinnerLabelText = document.getElementById('spinner-text');

    const searchBar = document.getElementById('search-bar');
    const refreshBtn = document.getElementById('refresh-btn');
    const storiesGrid = document.getElementById('stories-grid');
    const loadingState = document.getElementById('loading-state');
    const emptyState = document.getElementById('empty-state');
    const toastContainer = document.getElementById('toast-container');
    const librarySection = document.getElementById('library-section');

    /* ==========================================================================
       INITIALIZATION & CORE API COUPLING
       ========================================================================== */

    /**
     * Executes asynchronous collection of stories from DynamoDB metadata repository
     * Handles dual-format proxy responses natively.
     */
    async function fetchLibraryBookshelf(options = { isSilentPolling: false, isUserTriggeredRefresh: false }) {
        if (!options.isSilentPolling) showLoading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/stories`, {
                method: 'GET',
                headers: { 'Accept': 'application/json' }
            });

            if (!response.ok) throw new Error(`Fetch Error Status: ${response.status}`);

            const rawData = await response.json();
            // Handle dual response structure variants transparently
            const parsedStories = rawData.body ? JSON.parse(rawData.body) : rawData;

            if (!Array.isArray(parsedStories)) {
                throw new Error("Invalid response payload signature.");
            }

            state.stories = parsedStories;
            renderStoriesGrid();

            // Fire affirmative completion indicators upon direct dashboard link operations
            if (options.isUserTriggeredRefresh) {
                showToast("Library refreshed successfully.", "success");
            }

            // If a targeted tracking loop is currently active, review matching record state changes
            if (state.targetStoryId) {
                checkPollingStatus();
            }

        } catch (error) {
            console.error('Error tracking back library catalog:', error);
            if (!options.isSilentPolling) {
                if (error.message.includes('Failed to fetch')) {
                    showToast('Fetch Failed: Network connection lost or server unreachable.', 'error');
                } else {
                    showToast('Fetch Failed: Unable to read from the magical library.', 'error');
                }
                toggleViewStates(false, true, "Fetch Error Profile");
            }
        } finally {
            if (!options.isSilentPolling) showLoading(false);
        }
    }

    /**
     * Dispatches the payload data upstream to API Gateway
     * Handles dual response formatting signatures defensively
     */
    async function uploadNewStory(payload) {
        // Enforce complete blocking criteria state mutations across entry components
        setSubmitLoadingState(true, "Uploading story...");
        try {
            const response = await fetch(`${API_BASE_URL}/uploadStory`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) throw new Error(`Upload server error: ${response.status}`);

            const rawData = await response.json();
            const parsedResponse = rawData.body ? JSON.parse(rawData.body) : rawData;

            showToast("Story uploaded successfully.", "success");

            // Re-label visual processing markers for engine compilation pipeline
            updateSpinnerLabelText("Generating magical audio...");

            // Reset inputs & baseline components cleanly immediately
            storyForm.reset();
            currentCharCount.textContent = '0';

            // Establish highly reliable metadata index identifiers to trace generation state changes
            state.targetStoryId = parsedResponse.storyId || (parsedResponse.story && parsedResponse.story.storyId);
            state.pollingAttempts = 0;

            // Trigger smooth window transformation vectors down toward library
            librarySection.scrollIntoView({ behavior: 'smooth', block: 'start' });

            // Initialize standard intervals to review cloud rendering completions
            startPollingEngine();

        } catch (error) {
            console.error('Error uploading story content structure:', error);
            if (error.message.includes('Failed to fetch')) {
                showToast('Network Error: Failed to establish contact with the server.', 'error');
            } else {
                showToast('Upload Failed: The magic server encountered a problem processing the story.', 'error');
            }
            // Release execution system locks upon critical functional drops
            setSubmitLoadingState(false);
        }
    }

    /* ==========================================================================
       POLLING LOOP STATE MACHINE ENGINE
       ========================================================================== */

    function startPollingEngine() {
        if (state.pollingIntervalId) clearInterval(state.pollingIntervalId);

        // Execute an instant baseline update to parse library elements
        fetchLibraryBookshelf({ isSilentPolling: true });

        state.pollingIntervalId = setInterval(() => {
            state.pollingAttempts++;

            // Safety throttle rule: terminate polling after ~10 minutes (200 * 3s)
            if (state.pollingAttempts > 200) {
                clearInterval(state.pollingIntervalId);
                state.pollingIntervalId = null;
                state.targetStoryId = null;
                showToast('Polly Processing Timeout: The magic audio generation took too long.', 'error');
                setSubmitLoadingState(false);
                return;
            }

            fetchLibraryBookshelf({ isSilentPolling: true });
        }, 3000);
    }

    function checkPollingStatus() {
        if (!state.targetStoryId) return;

        // Track down item instances within the active data matrix matching exact database ID stamps
        const matchingStory = state.stories.find(s => s.storyId === state.targetStoryId);

        if (matchingStory && matchingStory.status && matchingStory.status.toLowerCase() === 'completed') {
            // Clean dynamic active processing flags
            clearInterval(state.pollingIntervalId);
            state.pollingIntervalId = null;
            state.targetStoryId = null;

            showToast("🎉 Audio generated successfully!", "success");
            setSubmitLoadingState(false);
            // Definitive render grid paint to ensure all UI features unlock completely
            renderStoriesGrid();
        }
    }

    /* ==========================================================================
       DYNAMICS RENDERING ENGINE
       ========================================================================== */

    /**
     * Evaluates current state structures against multi-token criteria filters
     * Ensures strict date-descending presentation.
     */
    function renderStoriesGrid() {
        // Clear past memory leak potentials
        storiesGrid.innerHTML = '';

        // Guard condition: Validate true structural presence within data layer arrays
        if (!state.stories || state.stories.length === 0) {
            toggleViewStates(false, true, "EmptyDynamoDB");
            return;
        }

        // Apply critical sorting logic: chronological timestamp parameters descending (newest entries first)
        const sortedStories = [...state.stories].sort((a, b) => {
            const dateA = a.uploadedAt ? new Date(a.uploadedAt) : new Date(0);
            const dateB = b.uploadedAt ? new Date(b.uploadedAt) : new Date(0);
            return dateB - dateA;
        });

        const keyword = state.filterKeyword.toLowerCase();

        // Multi-Token filter mechanism (Title, Voice, Status tracking)
        const filtered = sortedStories.filter(item => {
            const titleMatch = item.title ? item.title.toLowerCase().includes(keyword) : false;
            const voiceMatch = item.voice ? item.voice.toLowerCase().includes(keyword) : false;
            const statusMatch = item.status ? item.status.toLowerCase().includes(keyword) : false;
            return titleMatch || voiceMatch || statusMatch;
        });

        // Determine context-appropriate error text payloads for unmatched queries vs empty tables
        if (filtered.length === 0) {
            toggleViewStates(false, true, "NoSearchResults");
            return;
        }

        toggleViewStates(true, false);

        filtered.forEach(story => {
            const card = document.createElement('div');
            card.className = 'story-card';

            // Format absolute timestamps to clean, elegant calendar markers
            let formattedDate = 'Sometime Magical';
            if (story.uploadedAt) {
                try {
                    const dateObj = new Date(story.uploadedAt);
                    if (!isNaN(dateObj.getTime())) {
                        const monthStr = dateObj.toLocaleDateString(undefined, { month: 'short' });
                        const dayStr = dateObj.toLocaleDateString(undefined, { day: 'numeric' });
                        const yearStr = dateObj.toLocaleDateString(undefined, { year: 'numeric' });
                        formattedDate = `Uploaded on ${monthStr} ${dayStr}, ${yearStr}`;
                    }
                } catch(e) { console.error("Timestamp parsing fault:", e); }
            }

            const statusNormalized = story.status ? story.status.trim().toLowerCase() : 'processing';
            const isCompleted = statusNormalized === 'completed';

            // Build card template layout. Audio container remains an injection target element.
            card.innerHTML = `
                <div class="card-top">
                    <h3>${escapeHTML(story.title || 'Untitled Magic Tale')}</h3>
                    <div class="meta-info">
                        <div class="meta-item">
                            <i class="fa-solid fa-microphone"></i>
                            <span>Voice: <strong>${escapeHTML(story.voice || 'Joanna')}</strong></span>
                        </div>
                        <div class="meta-item">
                            <i class="fa-solid fa-calendar-days"></i>
                            <span>📅 ${formattedDate}</span>
                        </div>
                    </div>
                </div>

                <div class="card-bottom">
                    <div class="status-badge ${isCompleted ? 'status-completed' : 'status-processing'}">
                        <i class="fa-solid ${isCompleted ? 'fa-circle-check' : 'fa-spinner fa-spin'}"></i>
                        ${story.status || 'Processing'}
                    </div>

                    ${isCompleted && story.audioUrl ? `
                        <div class="audio-wrapper" id="audio-target-${story.storyId}">
                            <i class="fa-solid fa-play audio-play-icon" title="Magical Audio File Loaded"></i>
                        </div>
                    ` : ''}
                </div>
            `;

            // If processing complete, create the audio element via explicit JavaScript nodes
            if (isCompleted && story.audioUrl) {
                const audioContainer = card.querySelector(`#audio-target-${story.storyId}`);
                if (audioContainer) {
                    // 5. Verify pre-signed URL outputs exactly as returned
                    console.log("Injecting AWS Pre-Signed URL for initialization:", story.audioUrl);

                    // 2. Direct assignment to element attribute layout configuration structures
                    const audio = document.createElement('audio');
                    audio.controls = true;
                    audio.preload = "metadata";
                    audio.src = story.audioUrl; // Clean unencoded stream pointer attribution

                    // 4. Debug lifecycle monitoring frameworks
                    audio.addEventListener("loadedmetadata", () => {
                        console.log("Metadata Loaded for story ID:", story.storyId);
                    });

                    audio.addEventListener("canplay", () => {
                        console.log("Audio Ready for story ID:", story.storyId);
                    });

                    audio.addEventListener("play", () => {
                        console.log("Playing story ID:", story.storyId);
                    });

                    audio.addEventListener("error", () => {
                        console.error("Media Playback pipeline crash reported:", audio.error);
                        console.log("Failed Media Resource Context Target:", audio.currentSrc);

                        showToast("Unable to load audio.", "error");
                    });

                    // Append into place inside container layout wrappers
                    audioContainer.appendChild(audio);

                    // 3. Command hardware layers to fetch media context parameters instantly
                    audio.load();
                }
            }

            storiesGrid.appendChild(card);
        });
    }

    /* ==========================================================================
       UTILITIES & EVENT BINDINGS
       ========================================================================== */

    // Form submission operational management interceptors
    storyForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Double-submit safety gate mapping
        if (state.targetStoryId) {
            showToast("Please wait for your current magical tale to finish generating!", "error");
            return;
        }

        const payload = {
            title: titleInput.value.trim(),
            story: contentInput.value.trim()
        };

        if(!payload.title || !payload.story) {
            showToast('Please provide both a Title and some Story magic!', 'error');
            return;
        }

        uploadNewStory(payload);
    });

    // Handle interactive validation loops on text fields
    contentInput.addEventListener('input', () => {
        currentCharCount.textContent = contentInput.value.length;
    });

    // Instant Filter Reactive triggers
    searchBar.addEventListener('input', (e) => {
        state.filterKeyword = e.target.value;
        renderStoriesGrid();
    });

    // Refresh Action Link bindings
    refreshBtn.addEventListener('click', () => {
        fetchLibraryBookshelf({ isSilentPolling: false, isUserTriggeredRefresh: true });
    });

    /**
     * Switches viewport visibilities between data grids and variable semantic placeholder nodes
     */
    function toggleViewStates(hasData, isEmpty, emptyContext = "") {
        if (hasData) {
            storiesGrid.classList.remove('hidden');
        } else {
            storiesGrid.classList.add('hidden');
        }

        if (isEmpty) {
            emptyState.classList.remove('hidden');
            const headingNode = emptyState.querySelector('h3');
            const descriptionNode = emptyState.querySelector('p');
            const iconNode = emptyState.querySelector('.empty-icon');

            // Render alternate textual profiles depending on application configuration context
            if (emptyContext === "NoSearchResults") {
                iconNode.innerHTML = '<i class="fa-solid fa-magnifying-glass-blur"></i>';
                headingNode.textContent = "No stories matched your search.";
                descriptionNode.textContent = "Try altering your keywords or check your spelling!";
            } else {
                // Default baseline state matching original visual configuration structures
                iconNode.innerHTML = '<i class="fa-solid fa-book-open"></i>';
                headingNode.textContent = "📖 No magical stories yet!";
                descriptionNode.textContent = "Teachers can upload the first adventure.";
            }
        } else {
            emptyState.classList.add('hidden');
        }
    }

    function showLoading(isLoading) {
        if (isLoading) {
            loadingState.classList.remove('hidden');
            toggleViewStates(false, false);
        } else {
            loadingState.classList.add('hidden');
        }
    }

    function setSubmitLoadingState(isLoading, textContent = "Processing...") {
        if(isLoading) {
            formFieldset.disabled = true; // Hard lock structural safety blocking input injection
            submitBtn.disabled = true;
            btnText.classList.add('hidden');
            btnSpinner.classList.remove('hidden');
            updateSpinnerLabelText(textContent);
        } else {
            formFieldset.disabled = false;
            submitBtn.disabled = false;
            btnText.classList.remove('hidden');
            btnSpinner.classList.add('hidden');
        }
    }

    function updateSpinnerLabelText(text) {
        if (spinnerLabelText) {
            spinnerLabelText.textContent = text;
        }
    }

    /**
     * Spawns non-blocking animated toast elements for crisp feedback loops
     */
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const iconClass = type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation';

        toast.innerHTML = `
            <i class="fa-solid ${iconClass} toast-icon"></i>
            <span>${message}</span>
        `;

        toastContainer.appendChild(toast);

        // Animate cleanup destruction timelines automatically
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%) scale(0.9)';
            setTimeout(() => toast.remove(), 300);
        }, 5000);
    }

    /**
     * Secures string nodes against cross-site injection profiles
     */
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g,
            tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
        );
    }

    // Fire off initialization bootstrap sequence
    fetchLibraryBookshelf();
});