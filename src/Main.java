import sg.ui.ConsoleUI;

/**
 * SnapGrade — Peer Code Review & Feedback CLI
 *
 * Entry point. Just spins up the UI.
 * All logic lives in services, model, and storage layers.
 */
public class Main {
    public static void main(String[] args) {
        ConsoleUI ui = new ConsoleUI();
        ui.start();
    }
}
