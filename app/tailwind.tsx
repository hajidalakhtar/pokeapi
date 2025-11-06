import { Button, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEvent } from 'expo';
import { useAudioPlayer } from 'expo-audio';

export default function HalamanTailwind() {
    const videoSource =
        'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

    const audioSource = require('../assets/file_example_MP3_700KB.mp3');


    const player = useVideoPlayer(videoSource, player => {
        player.loop = true;
        player.play();
    });
    const AudioPlayer = useAudioPlayer(audioSource);
    const { isPlaying } = useEvent(player, 'playingChange', { isPlaying: player.playing });
    return (
        <SafeAreaView>
            <VideoView player={player} style={{ width: "100%", height: 400 }} />
            <Button
                title={isPlaying ? ' Pause' : ' Play'}
                onPress={() => {
                    if (isPlaying) {
                        player.pause();
                    } else {
                        player.play();
                    }
                }}
            />
            <Button title="Play Sound" onPress={() => AudioPlayer.play()} />



        </SafeAreaView>
    )
}