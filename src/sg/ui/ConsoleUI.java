package sg.ui;

import sg.exceptions.*;
import sg.model.*;
import sg.service.NotificationThread;
import sg.service.SnippetService;
import sg.storage.SessionStorage;

import java.io.IOException;
import java.util.*;

/**
 * The full CLI — every feature of SnapGrade accessed from here.
 * This is the only class that does I/O. All logic stays in services.
 *
 * Module 1 — Control statements, arrays, scanner
 * Module 4 — Try-catch wrapping all user actions
 * Module 5 — Collections displayed, reports exported
 */
public class ConsoleUI {

    private final Scanner scanner;
    private SnapGradeSession session;
    private SnippetService snippetService;
    private NotificationThread notifThread;
    private User currentUser;

    public ConsoleUI() {
        this.scanner = new Scanner(System.in);
        this.session = new SnapGradeSession();
        this.snippetService = new SnippetService(session);
    }

    
    public void start() {
        printBanner();
        loadSessionPrompt();
        loginMenu();

        // Start background notification thread — Module 4 multithreading
        notifThread = new NotificationThread(session, 30);
        notifThread.start();

        mainMenu();

        notifThread.stopThread();
        autoSavePrompt();
        System.out.println("\n  Goodbye! Keep coding. 👋\n");
    }

    
    private void loadSessionPrompt() {
        if (!SessionStorage.sessionFileExists()) return;
        System.out.print("  Saved session found. Load it? (y/n): ");
        String choice = scanner.nextLine().trim().toLowerCase();
        if (choice.equals("y")) {
            try {
                session = SessionStorage.loadSession();
                snippetService = new SnippetService(session);
                System.out.println("  ✔ Session loaded. ("
                        + session.getUserCount() + " users, "
                        + session.getSnippetCount() + " snippets)\n");
            } catch (IOException | SessionCorruptedException e) {
                System.out.println("  ✘ " + e.getMessage() + " — starting fresh.\n");
            }
        }
    }

    // ─────────────────────────────────────────
    // LOGIN / REGISTER
    // ─────────────────────────────────────────
    private void loginMenu() {
        System.out.println("  ┌─────────────────────────────┐");
        System.out.println("  │   Login or Register          │");
        System.out.println("  └─────────────────────────────┘");
        System.out.println("  [1] Login with existing username");
        System.out.println("  [2] Register new account");
        System.out.print("  Choice: ");

        String choice = scanner.nextLine().trim();
        switch (choice) {
            case "1":
                loginExisting();
                break;
            case "2":
                registerNew();
                break;
            default:
                System.out.println("  Invalid choice, registering new account.");
                registerNew();
                break;
        }
    }

    private void loginExisting() {
        System.out.print("  Username: ");
        String username = scanner.nextLine().trim();
        try {
            if (!session.userExists(username)) throw new UserNotFoundException(username);
            User user = session.getUser(username);
            
            System.out.print("  Password: ");
            String password = scanner.nextLine();
            
            if (!snippetService.verifyPassword(user, password)) {
                System.out.println("  ✘ Incorrect password for user '" + username + "'.");
                System.out.println("  Switching to register...");
                registerNew();
                return;
            }
            
            currentUser = user;
            System.out.println("  ✔ Welcome back, " + currentUser.getDisplayName() + "!\n");
        } catch (UserNotFoundException e) {
            System.out.println("  ✘ " + e.getMessage());
            System.out.println("  Switching to register...");
            registerNew();
        }
    }

    private void registerNew() {
        System.out.print("  Choose a username (no spaces): ");
        String username = scanner.nextLine().trim().replace(" ", "_");
        System.out.print("  Display name: ");
        String displayName = scanner.nextLine().trim();
        System.out.print("  Create a password: ");
        String password = scanner.nextLine();
        
        try {
            currentUser = snippetService.registerUser(username, displayName, password);
            System.out.println("  ✔ Account created! Welcome, " + currentUser.getDisplayName() + "!\n");
        } catch (IllegalArgumentException e) {
            System.out.println("  ✘ " + e.getMessage());
            registerNew();
        } catch (InvalidPasswordException e) {
            System.out.println("  ✘ " + e.getMessage());
            registerNew();
        }
    }

    // ─────────────────────────────────────────
    // MAIN MENU
    // ─────────────────────────────────────────
    private void mainMenu() {
        boolean exit = false;
        while (!exit) {
            printMainMenu();
            String choice = scanner.nextLine().trim();
            switch (choice) {
                case "1":
                    submitSnippet();
                    break;
                case "2":
                    reviewSnippet();
                    break;
                case "3":
                    viewMyFeedback();
                    break;
                case "4":
                    showLeaderboard();
                    break;
                case "5":
                    searchByTag();
                    break;
                case "6":
                    exportReport();
                    break;
                case "7":
                    saveSession();
                    break;
                case "8":
                    switchUser();
                    break;
                case "0":
                    exit = true;
                    break;
                default:
                    System.out.println("  Invalid option.\n");
                    break;
            }
        }
    }

    // ─────────────────────────────────────────
    // FEATURE 1 — SUBMIT SNIPPET
    // ─────────────────────────────────────────
    private void submitSnippet() {
        printSectionHeader("Submit a Code Snippet");

        System.out.print("  Tag (e.g. sorting, recursion, strings): ");
        String tag = scanner.nextLine().trim().toLowerCase();
        if (tag.isEmpty()) tag = "general";

        System.out.print("  Short description (optional, press Enter to skip): ");
        String desc = scanner.nextLine().trim();

        System.out.println("  Paste your code below. Type END on a new line when done:");
        StringBuilder code = new StringBuilder();
        String line;
        while (!(line = scanner.nextLine()).equals("END")) {
            code.append(line).append("\n");
        }

        // Module 4 — try-catch with custom exceptions
        try {
            CodeSnippet snippet = snippetService.submitSnippet(
                    currentUser.getUsername(), code.toString(), tag, desc);
            System.out.println("\n  ✔ Snippet submitted! ID: " + snippet.getSubmissionId());
            System.out.println("  It's now available for anonymous peer review.\n");
        } catch (EmptySnippetException | UserNotFoundException e) {
            System.out.println("  ✘ Error: " + e.getMessage() + "\n");
        }
    }

    // ─────────────────────────────────────────
    // FEATURE 2 — REVIEW A SNIPPET
    // ─────────────────────────────────────────
    private void reviewSnippet() {
        printSectionHeader("Review a Snippet");

        // Use PriorityQueue — least reviewed first — Module 5
        PriorityQueue<CodeSnippet> queue = session.getReviewQueue(currentUser.getUsername());

        if (queue.isEmpty()) {
            System.out.println("  No snippets available for you to review right now.");
            System.out.println("  (You may have reviewed everything, or there's nothing submitted yet.)\n");
            return;
        }

        System.out.println("  Snippets needing review (least reviewed first):\n");
        // Drain queue into list for display (PriorityQueue doesn't guarantee order on iteration)
        List<CodeSnippet> toReview = new ArrayList<>();
        while (!queue.isEmpty()) toReview.add(queue.poll());

        for (int i = 0; i < toReview.size(); i++) {
            CodeSnippet s = toReview.get(i);
            System.out.printf("  [%d] %s | %d review(s)%n", i + 1, s.generateSummary(), s.getReviewCount());
        }

        System.out.print("\n  Pick a number (or 0 to go back): ");
        int pick = readInt();
        if (pick == 0 || pick > toReview.size()) return;

        CodeSnippet chosen = toReview.get(pick - 1);
        System.out.println("\n  ─── Snippet: " + chosen.getSubmissionId() + " ───");
        System.out.println("  Tag: " + chosen.getTag());
        System.out.println("\n" + chosen.getCode());
        System.out.println("  ─────────────────────────────────────────");

        System.out.println("  Rate on 3 criteria (1 = poor, 5 = excellent):");
        System.out.print("  Correctness  (1-5): "); int c = readInt();
        System.out.print("  Readability  (1-5): "); int r = readInt();
        System.out.print("  Efficiency   (1-5): "); int e = readInt();
        System.out.print("  One line of feedback: ");
        String feedback = scanner.nextLine().trim();

        // Multiple catch clauses — Module 4
        try {
            ReviewEntry review = snippetService.submitReview(
                    currentUser.getUsername(), chosen.getSubmissionId(),
                    c, r, e, feedback);
            System.out.println("\n  ✔ Review submitted! Overall score given: "
                    + String.format("%.1f", review.getOverallRating()) + "/5.0\n");
        } catch (InvalidRatingException ex) {
            System.out.println("  ✘ " + ex.getMessage() + "\n");
        } catch (AlreadyReviewedException ex) {
            System.out.println("  ✘ " + ex.getMessage() + "\n");
        } catch (UserNotFoundException ex) {
            System.out.println("  ✘ " + ex.getMessage() + "\n");
        }
    }

    // ─────────────────────────────────────────
    // FEATURE 3 — VIEW MY FEEDBACK
    // ─────────────────────────────────────────
    private void viewMyFeedback() {
        printSectionHeader("My Submissions & Feedback");

        boolean found = false;
        for (CodeSnippet s : session.getAllSnippets()) {
            if (s.getSubmittedBy().equals(currentUser.getUsername())) {
                System.out.println(s.toDetailedReport());
                found = true;
            }
        }
        if (!found) System.out.println("  You haven't submitted any snippets yet.\n");

        // Clear notification count now that user has seen feedback
        currentUser.clearNotifications();
    }

    // ─────────────────────────────────────────
    // FEATURE 4 — LEADERBOARD
    // ─────────────────────────────────────────
    private void showLeaderboard() {
        printSectionHeader("Leaderboard — Top Rated Coders");

        // TreeMap sorted descending by rating — Module 5
        TreeMap<Double, List<String>> board = session.getLeaderboard();

        if (board.isEmpty() || board.firstKey() == 0.0) {
            System.out.println("  No ratings yet. Submit and review snippets to appear here!\n");
            return;
        }

        int rank = 1;
        for (Map.Entry<Double, List<String>> entry : board.entrySet()) {
            if (entry.getKey() == 0.0) continue;
            for (String name : entry.getValue()) {
                System.out.printf("  #%-3d %-25s %.1f / 5.0%n", rank, name, entry.getKey());
                rank++;
            }
        }
        System.out.println();
    }

    // ─────────────────────────────────────────
    // FEATURE 5 — SEARCH BY TAG
    // ─────────────────────────────────────────
    private void searchByTag() {
        printSectionHeader("Search Snippets by Tag");

        System.out.println("  Available tags: " + session.getAllTags());
        System.out.print("  Enter tag: ");
        String tag = scanner.nextLine().trim().toLowerCase();

        List<CodeSnippet> results = session.searchByTag(tag);
        if (results.isEmpty()) {
            System.out.println("  No snippets found with tag: " + tag + "\n");
            return;
        }

        System.out.println("  Found " + results.size() + " snippet(s):\n");
        for (CodeSnippet s : results) {
            System.out.println("  " + s.generateSummary());
        }

        System.out.print("\n  View a snippet's full code? Enter ID (or Enter to skip): ");
        String id = scanner.nextLine().trim();
        if (!id.isEmpty()) {
            CodeSnippet s = session.getSnippet(id);
            if (s != null) {
                System.out.println("\n" + s.toDetailedReport());
            } else {
                System.out.println("  Snippet not found.\n");
            }
        }
    }

    // ─────────────────────────────────────────
    // FEATURE 6 — EXPORT REPORT
    // ─────────────────────────────────────────
    private void exportReport() {
        printSectionHeader("Export Feedback Report");

        // Nested try — Module 4
        try {
            try {
                String filename = SessionStorage.exportReport(session, currentUser.getUsername());
                System.out.println("  ✔ Report exported to: " + filename + "\n");
            } catch (IOException e) {
                System.out.println("  ✘ Could not write report file: " + e.getMessage());
                System.out.println("  Printing to console instead:\n");
                // Fallback — print to console using FileWriter path failed
                for (CodeSnippet s : session.getAllSnippets()) {
                    if (s.getSubmittedBy().equals(currentUser.getUsername())) {
                        System.out.println(s.toDetailedReport());
                    }
                }
            }
        } catch (Exception e) {
            System.out.println("  ✘ Unexpected error: " + e.getMessage() + "\n");
        }
    }

    // ─────────────────────────────────────────
    // FEATURE 7 — SAVE SESSION
    // ─────────────────────────────────────────
    private void saveSession() {
        try {
            SessionStorage.saveSession(session);
            System.out.println("  ✔ Session saved.\n");
        } catch (IOException e) {
            System.out.println("  ✘ Could not save session: " + e.getMessage() + "\n");
        }
    }

    // ─────────────────────────────────────────
    // FEATURE 8 — SWITCH USER
    // ─────────────────────────────────────────
    private void switchUser() {
        notifThread.setCurrentUser(null);
        System.out.println("  Switching user...\n");
        loginMenu();
        notifThread.setCurrentUser(currentUser.getUsername());
        System.out.println("  ✔ Now logged in as: " + currentUser.getDisplayName() + "\n");
    }

    // ─────────────────────────────────────────
    // AUTO-SAVE ON EXIT
    // ─────────────────────────────────────────
    private void autoSavePrompt() {
        System.out.print("  Save session before exit? (y/n): ");
        if (scanner.nextLine().trim().equalsIgnoreCase("y")) {
            saveSession();
        }
    }

    // ─────────────────────────────────────────
    // HELPERS
    // ─────────────────────────────────────────
    private int readInt() {
        // Module 4 — try-catch for number format errors
        while (true) {
            try {
                String input = scanner.nextLine().trim();
                return Integer.parseInt(input);
            } catch (NumberFormatException e) {
                System.out.print("  Please enter a number: ");
            }
        }
    }

    private void printBanner() {
        System.out.println();
        System.out.println("  ╔══════════════════════════════════════╗");
        System.out.println("  ║         SnapGrade  v1.0              ║");
        System.out.println("  ║   Peer Code Review for Students      ║");
        System.out.println("  ╚══════════════════════════════════════╝");
        System.out.println();
    }

    private void printMainMenu() {
        System.out.println("  ┌──────────────────────────────────────┐");
        System.out.printf ("  │  Logged in: %-25s│%n", currentUser.getDisplayName());
        System.out.println("  ├──────────────────────────────────────┤");
        System.out.println("  │  [1]  Submit a snippet               │");
        System.out.println("  │  [2]  Review a snippet               │");
        System.out.println("  │  [3]  View my feedback               │");
        System.out.println("  │  [4]  Leaderboard                    │");
        System.out.println("  │  [5]  Search by tag                  │");
        System.out.println("  │  [6]  Export my report               │");
        System.out.println("  │  [7]  Save session                   │");
        System.out.println("  │  [8]  Switch user                    │");
        System.out.println("  │  [0]  Exit                           │");
        System.out.println("  └──────────────────────────────────────┘");
        System.out.print("  Choice: ");
    }

    private void printSectionHeader(String title) {
        System.out.println();
        StringBuilder sb = new StringBuilder("  ── " + title + " ");
        int dashCount = Math.max(0, 36 - title.length());
        for (int i = 0; i < dashCount; i++) {
            sb.append("─");
        }
        System.out.println(sb.toString());
    }
}
