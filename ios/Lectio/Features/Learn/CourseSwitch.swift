import SwiftUI

/// Latin or Greek: which course the student is in. Today, Course, Read,
/// Vocab and Settings all show it, since each of them follows it, and the
/// Course screen isn't in an AP student's tab bar.
struct CourseSwitch: View {
    @Environment(AppModel.self) private var model
    @Environment(\.library) private var library

    var body: some View {
        @Bindable var model = model
        if library?.greek != nil {
            Picker("Course", selection: $model.studyingGreek) {
                Text("Latin").tag(false)
                Text("Greek").tag(true)
            }
            .pickerStyle(.segmented)
            .accessibilityIdentifier("course-switch")
            .accessibilityHint("Switches between the Latin and Greek courses")
        }
    }
}
