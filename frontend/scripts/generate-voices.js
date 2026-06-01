const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');
const fs = require('fs');
const path = require('path');

const soundsDir = path.join(__dirname, '..', 'public', 'sounds');

if (!fs.existsSync(soundsDir)) {
    fs.mkdirSync(soundsDir, { recursive: true });
}

const events = [
    { name: 'user_welcome', text: "Welcome to the User Control Center." },
    { name: 'user_create', text: "New user has been provisioned successfully." },
    { name: 'user_update', text: "User details have been updated." },
    { name: 'user_delete', text: "User has been removed from the system." },
    { name: 'course_welcome', text: "Welcome to the Academic Course Catalog." },
    { name: 'course_create', text: "New course module has been successfully registered." },
    { name: 'course_update', text: "Course details have been modified." },
    { name: 'course_delete', text: "Course has been decommissioned from the catalog." },
    { name: 'action_warning', text: "Are you sure you want to proceed with this action?" },
    { name: 'operation_success', text: "Operation completed successfully." }
];

async function generateVoices() {
    console.log('Fetching voices...');
    const tts = new MsEdgeTTS();
    const voices = await tts.getVoices();
    const voice = voices.find(v => v.ShortName === 'en-US-JennyNeural') || voices.find(v => v.Gender === 'Female' && v.Locale === 'en-US');

    if (!voice) {
        console.error('Could not find suitable voice');
        return;
    }

    console.log(`Using voice: ${voice.FriendlyName} (${voice.ShortName})`);

    for (const event of events) {
        const filePath = path.join(soundsDir, `${event.name}.mp3`);
        console.log(`Generating: ${event.name}...`);

        try {
            const ttsInstance = new MsEdgeTTS();
            await ttsInstance.setMetadata(voice.ShortName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);

            console.log(`Synthesizing: ${event.name} (Plain Text)...`);

            const result = await ttsInstance.toStream(event.text);
            const audioStream = result.audioStream;

            if (audioStream) {
                const fileStream = fs.createWriteStream(filePath);
                await new Promise((resolve, reject) => {
                    audioStream.pipe(fileStream);
                    fileStream.on('finish', resolve);
                    fileStream.on('error', reject);
                    audioStream.on('error', reject);
                });

                const stats = fs.statSync(filePath);
                console.log(`✅ Generated: ${event.name}.mp3 - Size: ${stats.size} bytes`);
            } else {
                console.error(`❌ No audioStream in result for ${event.name}`);
            }
        } catch (error) {
            console.error(`❌ Failed to generate ${event.name}:`, error && error.message ? error.message : error);
        }

        // Add a small delay to prevent rate limiting or connection drops
        await new Promise(r => setTimeout(r, 1000));
    }

    console.log('\n🎉 All voices generated successfully!');
}

generateVoices().catch(console.error);
