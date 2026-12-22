import AVFoundation
import SwiftUI

/// Hearing Greek: the system's Greek voice, as on the website
/// (src/lib/speakGreek.ts).
///
/// iPhones ship a Modern Greek voice, not an ancient one, so the sounds are
/// modern (η as "ee", β as "v"). They are still the best guide there is
/// without recordings, and they read every word in the course. Modern voices
/// read monotonic Greek, so the text is simplified first: breathings and iota
/// subscripts go, and every accent becomes an acute.
@Observable
final class GreekSpeech {
    static let shared = GreekSpeech()

    /// The text being read aloud, if any.
    private(set) var speaking: String?

    @ObservationIgnored private let synthesizer = AVSpeechSynthesizer()
    @ObservationIgnored private let delegate = SpeechDelegate {
        Task { @MainActor in GreekSpeech.shared.finished() }
    }

    private init() {
        synthesizer.delegate = delegate
    }

    /// Polytonic Greek as a Modern Greek voice expects it.
    static func monotonic(_ s: String) -> String {
        var out = String.UnicodeScalarView()
        for u in s.decomposedStringWithCanonicalMapping.unicodeScalars {
            switch u.value {
            case 0x300, 0x342: out.append(Unicode.Scalar(UInt32(0x301))!)  // grave, circumflex -> acute
            case 0x313, 0x314, 0x345, 0x304, 0x306, 0x343: break    // breathings, iota subscript, macron, breve, coronis
            default: out.append(u)
            }
        }
        return String(out).precomposedStringWithCanonicalMapping
    }

    /// A course line as it should be read: no ending bars or emphasis
    /// marks, no verse number in front, no citation after.
    static func spoken(_ line: String) -> String {
        var s = line.replacingOccurrences(of: "|", with: "").replacingOccurrences(of: "*", with: "")
        if let open = s.lastIndex(of: "("), s.hasSuffix(")") { s = String(s[..<open]) }
        s = String(s.drop { $0.isNumber || $0 == " " })
        return s.trimmingCharacters(in: .whitespaces)
    }

    /// Reads `text` aloud, or stops if it is the text already being read.
    /// `rate` below 1 is slower, for single words.
    func toggle(_ text: String, rate: Float = 0.9) {
        if speaking == text {
            stop()
            return
        }
        synthesizer.stopSpeaking(at: .immediate)
        try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .spokenAudio, options: [.duckOthers])
        try? AVAudioSession.sharedInstance().setActive(true)
        let utterance = AVSpeechUtterance(string: Self.monotonic(text))
        if let voice = AVSpeechSynthesisVoice(language: "el-GR") { utterance.voice = voice }
        utterance.rate = AVSpeechUtteranceDefaultSpeechRate * rate
        speaking = text
        synthesizer.speak(utterance)
    }

    func stop() {
        synthesizer.stopSpeaking(at: .immediate)
        speaking = nil
    }

    fileprivate func finished() {
        guard !synthesizer.isSpeaking else { return }
        speaking = nil
        try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation)
    }
}

/// Tells GreekSpeech when the voice stops.
nonisolated private final class SpeechDelegate: NSObject, AVSpeechSynthesizerDelegate {
    let onFinish: @Sendable () -> Void

    init(onFinish: @escaping @Sendable () -> Void) {
        self.onFinish = onFinish
    }

    func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didFinish utterance: AVSpeechUtterance) { onFinish() }
    func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didCancel utterance: AVSpeechUtterance) { onFinish() }
}

/// A small button that reads Greek aloud, and stops it.
struct SpeakButton: View {
    let text: String
    var label = "Hear it"
    var rate: Float = 0.9

    var body: some View {
        let speech = GreekSpeech.shared
        let playing = speech.speaking == text
        Button {
            speech.toggle(text, rate: rate)
        } label: {
            Label(playing ? "Stop" : label, systemImage: playing ? "stop.fill" : "speaker.wave.2")
                .font(.footnote.weight(.semibold))
        }
        .buttonStyle(.bordered)
        .buttonBorderShape(.capsule)
        .tint(Palette.rubric)
        .controlSize(.small)
        .accessibilityHint("Reads the Greek aloud")
    }
}
