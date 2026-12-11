/**
 * 50-Question Deepfake & Media Literacy Bank
 * Categories: Visual Artifacts, Audio & Lip-Sync, Provenance & Metadata, Scam & Misinformation
 * Every question uses a strict zero-indexed `correctIndex` validated against `options`.
 */

window.QUIZ_QUESTION_BANK = [
  // ============================================================
  // 1. VISUAL ARTIFACTS (14 Questions)
  // ============================================================
  {
    id: 1,
    category: 'Visual Artifacts',
    question: 'When inspecting a close-up portrait for AI generation or face-swapping, what eye detail is a classic forensic giveaway?',
    options: [
      'Both pupils show slightly different eye colors under bright studio lights',
      'Corneal catchlight reflections in the left and right eyes appear mismatched or shaped differently',
      'The subject has slight red-eye from an older camera flash',
      'Eyelashes appear slightly darker than the eyebrows'
    ],
    correctIndex: 1,
    explanation: 'In real photography, both corneas reflect the same surrounding light sources from nearly identical angles. Generative models and face swaps frequently produce asymmetrical or inconsistent pupil catchlights.'
  },
  {
    id: 2,
    category: 'Visual Artifacts',
    question: 'Where are face-swap blending seams most commonly visible in manipulated video frames?',
    options: [
      'Along the jawline, hairline, ears, and shirt collar boundary',
      'Only at the outer corners of the video frame',
      'Exclusively on the bridge of the nose',
      'Across solid-colored clothing away from the head'
    ],
    correctIndex: 0,
    explanation: 'Face-swap models paste a synthesized face mask onto a target head, often leaving subtle blurring, skin-tone shifts, or warping along the jawline, hairline, and collar seams.'
  },
  {
    id: 3,
    category: 'Visual Artifacts',
    question: 'How does human blinking behavior often expose older or poorly tuned deepfake videos?',
    options: [
      'The subject blinks rapidly every single second without pause',
      'The subject shows abnormally infrequent blinking, frozen eyelids, or jittery half-blinks',
      'The subject always closes one eye slightly before the other',
      'Eye blinking causes the entire background wall to brighten'
    ],
    correctIndex: 1,
    explanation: 'Humans naturally blink roughly every 3–6 seconds, whereas synthetic generators trained mostly on open-eyed portraits often produce stiff gazes or unnatural eyelid motion.'
  },
  {
    id: 4,
    category: 'Visual Artifacts',
    question: 'Which texture anomaly frequently appears on the cheeks and forehead of deepfake faces?',
    options: [
      'Overly sharp film grain concentrated only on the chin',
      'Unnatural low-pass skin smoothing that erases fine pores and natural sensor noise',
      'Visible pixelation solely around the nostrils',
      'Bright cyan lines outlining every facial wrinkle'
    ],
    correctIndex: 1,
    explanation: 'Blending and upscaling steps in deepfake pipelines tend to smooth out high-frequency skin pores, creating a waxy or airbrushed appearance compared to surrounding hair or clothing.'
  },
  {
    id: 5,
    category: 'Visual Artifacts',
    question: 'What dental artifact is common when a person speaks or smiles in an AI-generated video?',
    options: [
      'Teeth appear slightly yellow under warm indoor lighting',
      'Individual teeth blur together into a uniform white bar or shift shape between frames',
      'Lower teeth are partially hidden behind the lower lip',
      'Canine teeth appear slightly longer than front incisors'
    ],
    correctIndex: 1,
    explanation: 'Generative models struggle to track fine, repeating dental boundaries during speech, often merging teeth into a featureless white strip or causing frame-to-frame flicker.'
  },
  {
    id: 6,
    category: 'Visual Artifacts',
    question: 'Why should forensic reviewers examine ears, earrings, and eyeglasses carefully?',
    options: [
      'Cameras automatically blur ears when autofocus locks onto the nose',
      'Diffusion and GAN models frequently render asymmetrical earrings, melted earlobes, or broken glasses rims',
      'Ears never cast shadows in real-world outdoor lighting',
      'Audio compression algorithms alter the shape of earlobes in MP4 files'
    ],
    correctIndex: 1,
    explanation: 'Accessories and side-profile anatomy sit near facial boundaries where generators have less spatial consistency, leading to mismatched earrings or glasses frames that vanish behind hair.'
  },
  {
    id: 7,
    category: 'Visual Artifacts',
    question: 'What happens in the background directly behind a moving deepfake subject in many videos?',
    options: [
      'Background straight lines (doorframes, blinds) subtly bend, ripple, or shimmer near the head edge',
      'The background turns completely black whenever the speaker pauses',
      'Background colors invert to negative hues during head turns',
      'Camera metadata embeds a red watermark in the top-left corner'
    ],
    correctIndex: 0,
    explanation: 'Spatial warping around the head boundary often pulls nearby straight lines—such as bookshelves or window blinds—causing localized shimmering as the head moves.'
  },
  {
    id: 8,
    category: 'Visual Artifacts',
    question: 'What does a sharp drop in skin detail during rapid head turns usually indicate?',
    options: [
      'Normal optical depth-of-field from a DSLR lens',
      'A face-swap model failing at extreme profile angles and reverting to blurry interpolation',
      'High-speed shutter stabilization',
      'An authentic smartphone portrait-mode filter'
    ],
    correctIndex: 1,
    explanation: 'Most face-swap models are trained primarily on front-facing angles; when a person turns sideways, the swapped mask often glitches, blurs, or briefly reveals the original face underneath.'
  },
  {
    id: 9,
    category: 'Visual Artifacts',
    question: 'Why are hands, fingers, and readable background text reliable checks for AI-generated images?',
    options: [
      'AI models intentionally omit hands from every generated image',
      'Generators often produce extra or fused fingers and garbled, unreadable background lettering',
      'Digital cameras cannot resolve text smaller than 24-point font',
      'PNG compression scrambles any text placed behind a human face'
    ],
    correctIndex: 1,
    explanation: 'Diffusion models lack true anatomical and linguistic reasoning, frequently producing distorted finger counts or pseudo-letters on signs, badges, and book spines.'
  },
  {
    id: 10,
    category: 'Visual Artifacts',
    question: 'What lighting clue can expose a pasted face even when skin texture looks convincing?',
    options: [
      'The subject wears dark clothing in a bright room',
      'Shadows on the face fall in the opposite direction of shadows on the neck and background',
      'Overhead fluorescent lights create mild glare on eyeglasses',
      'The face appears centered within a 16:9 frame'
    ],
    correctIndex: 1,
    explanation: 'Splicing a donor face lit from the left onto a target body lit from the right creates conflicting shadow directions between the cheeks, neck, and surrounding environment.'
  },
  {
    id: 11,
    category: 'Visual Artifacts',
    question: 'What does "temporal flicker" refer to in deepfake video forensics?',
    options: [
      'A battery-saving screen dimmer on mobile devices',
      'Frame-by-frame jitter in facial features, skin tone, or hair strands because frames are synthesized independently',
      'Deliberate strobe lighting used in music videos',
      'Standard 24fps cinematic motion blur'
    ],
    correctIndex: 1,
    explanation: 'Because many deepfake pipelines process video one frame at a time without strict 3D temporal memory, subtle micro-features pulse or shimmer across consecutive frames.'
  },
  {
    id: 12,
    category: 'Visual Artifacts',
    question: 'How can hair strands around the forehead help distinguish real footage from a face swap?',
    options: [
      'Real hair never moves during speech',
      'Face swaps often create a soft, semi-transparent halo or cut off stray hair strands abruptly at the mask edge',
      'Authentic hair always appears pixelated under indoor lighting',
      'AI models render every individual hair strand twice as thick'
    ],
    correctIndex: 1,
    explanation: 'Fine, wispy hair crossing the forehead is hard to segment cleanly, so face-swap masks frequently clip, blur, or ghost stray hairs where the mask ends.'
  },
  {
    id: 13,
    category: 'Visual Artifacts',
    question: 'What visual cue is revealed when comparing skin tone on the face versus the neck or hands?',
    options: [
      'Faces and hands always have identical brightness in real photos',
      'A sudden color temperature shift or mismatched contrast boundary between face and neck',
      'Slight tanning differences between forearms and palms',
      'Natural freckles appearing only on the nose'
    ],
    correctIndex: 1,
    explanation: 'If color matching fails during face replacement, the face may look slightly warmer, cooler, or more saturated than the adjacent neck and ears.'
  },
  {
    id: 14,
    category: 'Visual Artifacts',
    question: 'What does a Grad-CAM attention heatmap highlight in an explainable deepfake detector?',
    options: [
      'The geographic GPS location where the photo was captured',
      'The specific facial pixels and boundary regions that most strongly influenced the AI verdict',
      'The total megabyte size of the uploaded file',
      'The audio loudness levels across the video timeline'
    ],
    correctIndex: 1,
    explanation: 'Grad-CAM visualizes model attention gradients directly on the image, showing human reviewers whether the detector focused on suspicious jawline seams, eyes, or texture artifacts.'
  },

  // ============================================================
  // 2. AUDIO & LIP-SYNC (12 Questions)
  // ============================================================
  {
    id: 15,
    category: 'Audio & Lip-Sync',
    question: 'Which acoustic cue most strongly points to an AI-cloned voice in suspicious speech audio?',
    options: [
      'The speaker speaks with a regional accent',
      'Missing high-frequency spectral detail and absence of natural breathing pauses',
      'Background music plays softly behind the speaker',
      'The audio clip is recorded in stereo format'
    ],
    correctIndex: 1,
    explanation: 'Neural vocoders often truncate frequencies above 8–12 kHz and generate overly smooth transitions without natural biological breath intakes or throat resonance.'
  },
  {
    id: 16,
    category: 'Audio & Lip-Sync',
    question: 'What is "flat prosody" in synthetic voice detection?',
    options: [
      'Speaking exclusively about financial topics',
      'Uniform pitch, rhythm, and emotional cadence that fails to adapt naturally to sentence stress',
      'Recording speech with an external lapel microphone',
      'Lowering audio volume during the last second of a clip'
    ],
    correctIndex: 1,
    explanation: 'Cloned speech often lacks spontaneous micro-hesitations, pitch inflection, and authentic emotional emphasis, producing an unnaturally even cadence across long sentences.'
  },
  {
    id: 17,
    category: 'Audio & Lip-Sync',
    question: 'How does phoneme-to-mouth desync reveal lip-sync deepfakes (such as Wav2Lip)?',
    options: [
      'The speaker moves their eyebrows while talking',
      'Bilabial sounds like /p/, /b/, and /m/ occur while the lips remain visibly parted or lag behind audio',
      'The speaker pauses for half a second before answering a question',
      'The video resolution drops during quiet moments'
    ],
    correctIndex: 1,
    explanation: 'Pronouncing /p/, /b/, and /m/ physically requires closing the lips; automated lip-sync generators frequently miss tight lip closures or drift slightly out of phase with audio.'
  },
  {
    id: 18,
    category: 'Audio & Lip-Sync',
    question: 'What happens to background room noise ("room tone") in many spliced or cloned audio clips?',
    options: [
      'Room tone remains completely uniform throughout the entire broadcast',
      'The noise floor abruptly drops to pure digital silence between spoken words or shifts timbre at splice points',
      'Room tone becomes louder than the speaker during every vowel',
      'Air conditioning hum automatically converts into echo'
    ],
    correctIndex: 1,
    explanation: 'Text-to-speech clips often insert zero-amplitude digital silence between phrases or fail to match the ambient room acoustics of real recorded footage.'
  },
  {
    id: 19,
    category: 'Audio & Lip-Sync',
    question: 'Why do forensic audio detectors inspect Mel-spectrograms?',
    options: [
      'To translate spoken languages into text captions',
      'To visualize frequency energy over time and spot artificial harmonic cutoffs or vocoder grid patterns',
      'To measure the file download speed of an MP3 stream',
      'To identify the brand of smartphone used to play the audio'
    ],
    correctIndex: 1,
    explanation: 'Mel-spectrograms convert sound into time-frequency heatmaps where neural vocoder artifacts—such as missing upper harmonics or repeating spectral bands—stand out clearly.'
  },
  {
    id: 20,
    category: 'Audio & Lip-Sync',
    question: 'Which subtle mouth-area artifact often appears in AI-dubbed or lip-synced videos?',
    options: [
      'Crisp lip edges that match surrounding skin lighting',
      'A blurred rectangular patch around the mouth and chin with lower resolution than the upper face',
      'Natural saliva reflection on the lower lip',
      'Slight jaw movement synchronized with head nods'
    ],
    correctIndex: 1,
    explanation: 'Lip-sync generators typically re-synthesize only a lower-face bounding box, leaving a visible sharpness mismatch between the upper cheeks/eyes and the mouth region.'
  },
  {
    id: 21,
    category: 'Audio & Lip-Sync',
    question: 'What artifact can reveal a real-time AI voice changer during a live phone or video call?',
    options: [
      'Clear pronunciation of technical words',
      'Noticeable processing delay, metallic phase artifacts on sibilants (/s/, /sh/), and glitching when two people talk at once',
      'Slight background street traffic noise',
      'A caller asking to verify your ticket number'
    ],
    correctIndex: 1,
    explanation: 'Real-time voice conversion pipelines introduce slight latency and struggle when background voices, laughter, or overlapping speech enter the microphone.'
  },
  {
    id: 22,
    category: 'Audio & Lip-Sync',
    question: 'How do natural human breath intakes differ from AI-synthesized speech?',
    options: [
      'Humans never breathe between long sentences',
      'Human speech includes subtle, irregular micro-breaths and mouth clicks tied to lung capacity, whereas cloned audio often omits or repeats identical synthetic breaths',
      'AI voices always breathe loudly after every single word',
      'Human breaths only occur at frequencies above 20 kHz'
    ],
    correctIndex: 1,
    explanation: 'Biological speech relies on airflow from the lungs, creating natural pacing and subtle breath noises that neural synthesizers frequently skip or render mechanically.'
  },
  {
    id: 23,
    category: 'Audio & Lip-Sync',
    question: 'What does an abrupt cutoff above 8 kHz in an audio spectrogram often suggest?',
    options: [
      'Studio-mastered lossless recording',
      'Low-bitrate neural vocoder synthesis or heavy bandwidth compression common in older voice clones',
      'Authentic live concert recording',
      'Hardware microphone bass boost'
    ],
    correctIndex: 1,
    explanation: 'Many neural text-to-speech and voice-cloning models synthesize audio at 16 kHz sample rates, creating a sharp ceiling at 8 kHz where upper harmonics vanish.'
  },
  {
    id: 24,
    category: 'Audio & Lip-Sync',
    question: 'When a video shows someone speaking urgently in a noisy crowd, what audio clue indicates tampering?',
    options: [
      'Crowd noise fluctuates naturally as the camera pans',
      'The speaker’s voice sounds like a dry, echo-free studio recording with zero environmental reverb',
      'Wind briefly hits the microphone outdoors',
      'Distant sirens are faintly audible'
    ],
    correctIndex: 1,
    explanation: 'Voice clones generated in isolation lack the physical room acoustics and outdoor reverberation of the scene shown on screen, creating an acoustic mismatch.'
  },
  {
    id: 25,
    category: 'Audio & Lip-Sync',
    question: 'How can emotional tone mismatch expose a lip-sync deepfake?',
    options: [
      'The speaker smiles briefly at the end of a joke',
      'The voice sounds panicked or furious while the speaker’s eyes, eyebrows, and posture stay completely calm and static',
      'The speaker speaks slowly to emphasize a point',
      'The video switches camera angles mid-sentence'
    ],
    correctIndex: 1,
    explanation: 'Audio-driven mouth reenactment models often animate only the lips, leaving the upper face and body posture emotionally disconnected from the cloned speech.'
  },
  {
    id: 26,
    category: 'Audio & Lip-Sync',
    question: 'What happens when a cloned voice attempts to pronounce unfamiliar names, acronyms, or mixed-language phrases?',
    options: [
      'It asks the listener to spell the word',
      'It often produces sudden robotic stumbles, unnatural syllable stress, or metallic buzzes',
      'It automatically translates the entire clip into English',
      'It increases background noise to mask the word'
    ],
    correctIndex: 1,
    explanation: 'Out-of-vocabulary proper nouns and acronyms force text-to-speech models into phonetic guesswork, revealing unnatural pronunciation and vocoder glitches.'
  },

  // ============================================================
  // 3. PROVENANCE & METADATA (12 Questions)
  // ============================================================
  {
    id: 27,
    category: 'Provenance & Metadata',
    question: 'What is the primary purpose of C2PA Content Credentials?',
    options: [
      'Increasing video playback resolution on mobile screens',
      'Cryptographically certifying the origin, creation tool, and edit history of digital media',
      'Compressing audio streams to save cloud storage',
      'Automatically blurring faces for privacy compliance'
    ],
    correctIndex: 1,
    explanation: 'The Coalition for Content Provenance and Authenticity (C2PA) embeds tamper-evident cryptographic manifests that record whether media came from a physical camera or an AI generator.'
  },
  {
    id: 28,
    category: 'Provenance & Metadata',
    question: 'What does finding tags like "ComfyUI", "Stable Diffusion", or "Midjourney" in image metadata indicate?',
    options: [
      'The photo was captured with a Sony mirrorless lens',
      'The image was created or processed using generative AI software',
      'The file was compressed by a standard web browser',
      'The image passed hardware camera authentication'
    ],
    correctIndex: 1,
    explanation: 'Many AI image tools embed workflow prompts, model hashes, or software signatures inside PNG text chunks or EXIF/XMP metadata headers unless explicitly stripped.'
  },
  {
    id: 29,
    category: 'Provenance & Metadata',
    question: 'Why does stripped EXIF metadata alone NOT prove an image is a deepfake?',
    options: [
      'EXIF metadata is only used in WAV audio files',
      'Most social media platforms and messaging apps automatically strip EXIF headers when photos are uploaded',
      'Real digital cameras never store EXIF metadata',
      'Stripping EXIF automatically turns a JPEG into a video'
    ],
    correctIndex: 1,
    explanation: 'Platforms like WhatsApp, Instagram, and X routinely strip EXIF data for privacy and compression, so missing metadata is only a mild contextual signal—not proof of manipulation.'
  },
  {
    id: 30,
    category: 'Provenance & Metadata',
    question: 'What does Error Level Analysis (ELA) measure in JPEG images?',
    options: [
      'The exact GPS coordinates of the photographer',
      'Differences in compression error levels across 8x8 pixel blocks to spot spliced or edited regions',
      'The frame rate of an embedded video stream',
      'The speaker’s voice pitch in decibels'
    ],
    correctIndex: 1,
    explanation: 'When a spliced element from a different source or AI pass is saved into an existing JPEG, its local compression error rate often differs visibly from surrounding untouched areas.'
  },
  {
    id: 31,
    category: 'Provenance & Metadata',
    question: 'How does reverse image search help defeat synthetic misinformation?',
    options: [
      'It decrypts C2PA private keys',
      'It traces whether an image or video frame actually originated years earlier from an unrelated event',
      'It repairs blurred jawline seams in deepfakes',
      'It detects high-frequency audio cutoffs'
    ],
    correctIndex: 1,
    explanation: 'Many viral misinformation campaigns recycle real photos out of context or re-upload known AI art; reverse image search reveals the earliest publication date and original context.'
  },
  {
    id: 32,
    category: 'Provenance & Metadata',
    question: 'What makes cryptographic C2PA provenance stronger than traditional EXIF tags?',
    options: [
      'C2PA files are always smaller in kilobytes',
      'C2PA manifests are digitally signed so unauthorized edits break the signature verification',
      'EXIF tags cannot store camera model names',
      'C2PA works exclusively on printed paper documents'
    ],
    correctIndex: 1,
    explanation: 'Plain EXIF fields can be edited with free text tools, whereas C2PA binds the manifest to a cryptographic hash and certificate that flags tampering if altered.'
  },
  {
    id: 33,
    category: 'Provenance & Metadata',
    question: 'Why can taking a screenshot of an AI image bypass simple metadata checks?',
    options: [
      'Screenshots automatically add real DSLR lens tags',
      'Screenshotting re-encodes the pixels as a brand-new image file, discarding original AI software headers',
      'Screenshots double the color bit-depth of the original file',
      'Operating systems embed C2PA certificates into all screenshots'
    ],
    correctIndex: 1,
    explanation: 'Re-saving or screenshotting strips embedded PNG/XMP generator tags, which is why forensic systems pair metadata checks with pixel-level and AI visual inspection.'
  },
  {
    id: 34,
    category: 'Provenance & Metadata',
    question: 'What suspicious clue might appear when comparing a file’s EXIF "DateTimeOriginal" with the claimed breaking event?',
    options: [
      'The camera aperture is set to f/2.8',
      'The original capture timestamp predates the claimed event by months or years, or shows an impossible timezone',
      'The image resolution is 1920x1080',
      'The file extension is lowercase .jpg'
    ],
    correctIndex: 1,
    explanation: 'Timestamp discrepancies in intact metadata—combined with weather, shadows, or landmarks—can quickly expose staged or recycled media.'
  },
  {
    id: 35,
    category: 'Provenance & Metadata',
    question: 'Why are probabilistic detection scores framed as "indicators" rather than 100% proof?',
    options: [
      'Because browsers cannot calculate percentages',
      'Heavy social media recompression or filters can mimic artifacts, while advanced generators can evade single detectors',
      'Because metadata files are encrypted by default',
      'Because human eyes cannot see red or green colors'
    ],
    correctIndex: 1,
    explanation: 'No single forensic detector is infallible; combining pixel cues, AI visual reasoning, and source provenance provides strong decision support for human verification.'
  },
  {
    id: 36,
    category: 'Provenance & Metadata',
    question: 'What does an "XMP Edit History" listing Adobe Firefly or Generative Fill tell an investigator?',
    options: [
      'The photo was taken on film and scanned',
      'AI-assisted inpainting or generative edits were applied to part or all of the image',
      'The photo was never opened in any editing software',
      'The audio track contains synthetic speech'
    ],
    correctIndex: 1,
    explanation: 'Editing suites often record tool actions in XMP metadata, helping reviewers distinguish minor color grading from generative content insertion.'
  },
  {
    id: 37,
    category: 'Provenance & Metadata',
    question: 'What does a discrete Laplacian variance metric evaluate in image forensics?',
    options: [
      'The number of faces present in a video',
      'High-frequency spatial texture sharpness vs. unnatural blurring or synthetic checkerboard noise',
      'The audio sample rate in kilohertz',
      'The length of the image filename'
    ],
    correctIndex: 1,
    explanation: 'Laplacian variance measures rapid pixel intensity changes; abnormally low values suggest face-swap smoothing, while extreme spikes can indicate upscaler checkerboard noise.'
  },
  {
    id: 38,
    category: 'Provenance & Metadata',
    question: 'What is the limitation of relying solely on invisible digital watermarks to catch deepfakes?',
    options: [
      'Watermarks can only be placed on black-and-white images',
      'Open-source generators may not embed watermarks, and cropping, noise, or re-encoding can degrade weak watermarks',
      'Invisible watermarks double the video playback speed',
      'Watermarks require a physical USB dongle to view images'
    ],
    correctIndex: 1,
    explanation: 'Because malicious actors can use unwatermarked open models or apply compression/cropping attacks, watermarking must be layered with forensic detection and media literacy.'
  },

  // ============================================================
  // 4. SCAM & MISINFORMATION DEFENSE (12 Questions)
  // ============================================================
  {
    id: 39,
    category: 'Scam & Misinformation',
    question: 'An executive receives an urgent voice message sounding like the CEO demanding an immediate secret wire transfer. What is the safest first step?',
    options: [
      'Process half the transfer immediately to stay safe',
      'Verify via an independent, trusted channel (such as calling a known internal number or in-person confirmation)',
      'Reply to the same unknown messaging thread asking if it is really them',
      'Check whether the caller speaks with confidence'
    ],
    correctIndex: 1,
    explanation: 'Out-of-band verification breaks the attacker’s control of the spoofed channel; never trust caller ID or voice familiarity alone when authorizing financial transfers.'
  },
  {
    id: 40,
    category: 'Scam & Misinformation',
    question: 'How do scammers use AI voice cloning in "virtual kidnapping" or family emergency scams?',
    options: [
      'They mail physical letters with forged handwriting',
      'They clone a relative’s voice from social media videos and create high-stress urgency demanding instant payment before you can verify',
      'They hack your bank’s physical ATM',
      'They send low-resolution cartoons instead of audio'
    ],
    correctIndex: 1,
    explanation: 'Only a few seconds of public audio from reels or voicemails can clone a voice; scammers pair that voice with panic and secrecy to prevent victims from calling the relative directly.'
  },
  {
    id: 41,
    category: 'Scam & Misinformation',
    question: 'What simple household protocol protects families against AI voice-clone emergency scams?',
    options: [
      'Sharing passwords on public social profiles',
      'Establishing a private family "safe word" and agreeing to always hang up and call back on a saved number',
      'Switching all phones permanently to airplane mode',
      'Never answering calls from saved contacts'
    ],
    correctIndex: 1,
    explanation: 'An offline shared safe word cannot be guessed from public social media clips, and hanging up to dial a known number bypasses spoofed caller IDs.'
  },
  {
    id: 42,
    category: 'Scam & Misinformation',
    question: 'During a suspicious live video call, what real-time test can expose a basic face-swap overlay?',
    options: [
      'Asking the person to turn up their speaker volume',
      'Asking the person to turn sideways, wave a hand slowly across their face, or tilt their head',
      'Asking them what browser they are using',
      'Taking a screenshot of their profile picture'
    ],
    correctIndex: 1,
    explanation: 'Real-time face-swap filters frequently glitch, detach, or distort when occluded by a hand or rotated to an extreme side profile.'
  },
  {
    id: 43,
    category: 'Scam & Misinformation',
    question: 'Why do synthetic misinformation clips often feature shocking claims from celebrities or politicians right before major news events?',
    options: [
      'AI models can only generate political speeches',
      'High emotional outrage bypasses critical thinking and encourages people to share before fact-checking',
      'Breaking news automatically disables forensic tools',
      'Celebrities rarely post authentic videos online'
    ],
    correctIndex: 1,
    explanation: 'Emotional urgency ("share before this gets deleted!") is engineered to trigger impulsive forwarding before reputable outlets or fact-checkers can debunk the clip.'
  },
  {
    id: 44,
    category: 'Scam & Misinformation',
    question: 'If a leaked clip of a public official appears only on unverified anonymous accounts, what is the best verification habit?',
    options: [
      'Assume it is real if it already has 10,000 reposts',
      'Cross-check with credible independent newsrooms, official statements, and original broadcast archives before sharing',
      'Trust the video if the audio is loud and clear',
      'Share it with a question mark so followers decide'
    ],
    correctIndex: 1,
    explanation: 'High engagement counts often come from bot amplification; checking independent corroboration and primary sources prevents spreading fabricated media.'
  },
  {
    id: 45,
    category: 'Scam & Misinformation',
    question: 'How do attackers attempt to bypass financial KYC (Know Your Customer) video verification?',
    options: [
      'By submitting valid paper passports in person',
      'By injecting pre-rendered deepfake video streams or virtual cameras into selfie liveness checks',
      'By using longer passwords during login',
      'By disabling browser cookies'
    ],
    correctIndex: 1,
    explanation: 'Fraudsters use virtual camera drivers and real-time face swaps to impersonate stolen IDs, prompting banks to combine liveness challenges with injection-attack detection.'
  },
  {
    id: 46,
    category: 'Scam & Misinformation',
    question: 'Why should organizations enforce "dual authorization" for large payments or credential resets?',
    options: [
      'To double email inbox storage',
      'So a single spoofed video or voice call from an impersonated executive cannot authorize funds unilaterally',
      'To avoid using accounting software',
      'To speed up international wire transfers without review'
    ],
    correctIndex: 1,
    explanation: 'Requiring independent sign-off from two verified channels ensures a convincing deepfake impersonation cannot bypass financial controls.'
  },
  {
    id: 47,
    category: 'Scam & Misinformation',
    question: 'What privacy practice reduces the risk of someone cloning your voice or likeness?',
    options: [
      'Recording long public voice introductions on every platform',
      'Limiting public access to clear voice/video clips and disabling generic "say your name" voicemail greetings if targeted',
      'Using the same profile photo everywhere',
      'Posting high-resolution ID photos online'
    ],
    correctIndex: 1,
    explanation: 'Voice cloners need clean, uninterrupted speech samples; keeping personal accounts private and using standard carrier voicemail greetings reduces usable source material.'
  },
  {
    id: 48,
    category: 'Scam & Misinformation',
    question: 'A viral investment ad shows a well-known tech founder promising guaranteed 300% crypto returns. What are the red flags?',
    options: [
      'The founder wears casual clothing',
      'Impossible financial guarantees paired with slight lip-sync stiffness and links to unfamiliar domains',
      'The video uses subtitles for accessibility',
      'The video is posted in portrait 9:16 aspect ratio'
    ],
    correctIndex: 1,
    explanation: 'Deepfake celebrity endorsement scams combine cloned likenesses with get-rich-quick urgency and off-brand landing pages to steal deposits.'
  },
  {
    id: 49,
    category: 'Scam & Misinformation',
    question: 'What does "liar’s dividend" mean in the context of deepfake threats?',
    options: [
      'A financial bonus paid to ethical AI researchers',
      'Real wrongdoers dismissing genuine, authentic evidence as "just a deepfake" because public trust has eroded',
      'A fee charged by social platforms to label AI posts',
      'A bug that lowers video compression quality'
    ],
    correctIndex: 1,
    explanation: 'When people know convincing fakes exist, bad actors can falsely deny real incriminating video or audio—making reliable authentication tools just as vital as fake detection.'
  },
  {
    id: 50,
    category: 'Scam & Misinformation',
    question: 'Which three pillars together form a durable defense against synthetic media harm?',
    options: [
      'Faster GPUs, larger screens, and paid subscriptions',
      'Detection & provenance technology, public media literacy, and strong reporting/legal policy',
      'Deleting all social media accounts, banning cameras, and turning off Wi-Fi',
      'Only relying on visual inspection without software tools'
    ],
    correctIndex: 1,
    explanation: 'Technical detectors and C2PA provenance, educated users who verify before sharing, and clear accountability policies reinforce one another against evolving synthetic threats.'
  }
];
