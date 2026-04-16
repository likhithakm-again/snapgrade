package sg.storage;

import sg.exceptions.SessionCorruptedException;
import sg.model.SnapGradeSession;
import sg.model.CodeSnippet;
import sg.model.ReviewEntry;

import java.io.*;
import java.text.SimpleDateFormat;
import java.util.Date;


public class SessionStorage {

    private static final String DEFAULT_FILE = "snapgrade_session.sg";

    
    public static void saveSession(SnapGradeSession session, String filepath) throws IOException {
        try (ObjectOutputStream oos = new ObjectOutputStream(
                new FileOutputStream(filepath))) {         // Byte stream
            oos.writeObject(session);
            System.out.println("  Session saved to: " + filepath);
        }
    }

    public static void saveSession(SnapGradeSession session) throws IOException {
        saveSession(session, DEFAULT_FILE);
    }

    
    public static SnapGradeSession loadSession(String filepath)
            throws IOException, SessionCorruptedException {
        File file = new File(filepath);
        if (!file.exists()) throw new FileNotFoundException("No session file at: " + filepath);

        try (ObjectInputStream ois = new ObjectInputStream(
                new FileInputStream(filepath))) {          // Byte stream 
            Object obj = ois.readObject();
            if (!(obj instanceof SnapGradeSession))
                throw new SessionCorruptedException(filepath);
            return (SnapGradeSession) obj;
        } catch (ClassNotFoundException | ClassCastException e) {
            throw new SessionCorruptedException(filepath);
        }
    }

    public static SnapGradeSession loadSession() throws IOException, SessionCorruptedException {
        return loadSession(DEFAULT_FILE);
    }

    public static boolean sessionFileExists() {
        return new File(DEFAULT_FILE).exists();
    }


    public static String exportReport(SnapGradeSession session, String username) throws IOException {
        String timestamp  = new SimpleDateFormat("yyyyMMdd_HHmmss").format(new Date());
        String filename   = "snapgrade_report_" + username + "_" + timestamp + ".txt";

        try (FileWriter fw = new FileWriter(filename);
             BufferedWriter bw = new BufferedWriter(fw)) {

            bw.write("========================================\n");
            bw.write("       SNAPGRADE FEEDBACK REPORT        \n");
            bw.write("========================================\n");
            bw.write("User     : " + username + "\n");
            bw.write("Exported : " + new Date() + "\n");
            bw.write("========================================\n\n");

            bw.write("YOUR SUBMISSIONS\n");
            bw.write(new String(new char[40]).replace('\0', '-') + "\n");

            boolean found = false;
            for (CodeSnippet snippet : session.getAllSnippets()) {
                if (snippet.getSubmittedBy().equals(username)) {
                    bw.write(snippet.toDetailedReport());
                    bw.newLine();
                    found = true;
                }
            }
            if (!found) bw.write("No submissions yet.\n");

            bw.write("\nYOUR REVIEWS GIVEN\n");
            bw.write(new String(new char[40]).replace('\0', '-') + "\n");

            boolean reviewFound = false;
            for (CodeSnippet snippet : session.getAllSnippets()) {
                for (ReviewEntry review : snippet.getReviews()) {
                    if (review.getSubmittedBy().equals(username)) {
                        bw.write(review.generateSummary() + "\n");
                        reviewFound = true;
                    }
                }
            }
            if (!reviewFound) bw.write("No reviews given yet.\n");
        }

        return filename;
    }
}
