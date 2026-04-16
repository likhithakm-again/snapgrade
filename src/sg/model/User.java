package sg.model;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;


public class User implements Serializable {
    private static final long serialVersionUID = 1L;

    private final String username;
    private String displayName;
    private final String password;                     // Password for authentication
    private final List<String> submittedSnippetIds;   // IDs of snippets they submitted
    private final List<String> reviewedSnippetIds;    // IDs of snippets they reviewed
    private int notificationCount;                    // unread review notifications

    public User(String username, String displayName, String password) {
        this.username            = username.toLowerCase().trim();
        this.displayName         = displayName.trim();
        this.password            = password;
        this.submittedSnippetIds = new ArrayList<>();
        this.reviewedSnippetIds  = new ArrayList<>();
        this.notificationCount   = 0;
    }

    // Overloaded — when display name not provided, default to username
    public User(String username, String password) {
        this(username, username, password);
    }

    public void recordSubmission(String snippetId) {
        submittedSnippetIds.add(snippetId);
    }

    public void recordReview(String snippetId) {
        reviewedSnippetIds.add(snippetId);
    }

    public boolean hasReviewed(String snippetId) {
        return reviewedSnippetIds.contains(snippetId);
    }

    public boolean hasSubmitted(String snippetId) {
        return submittedSnippetIds.contains(snippetId);
    }

    public void incrementNotifications()         { notificationCount++; }
    public void clearNotifications()             { notificationCount = 0; }
    public int getNotificationCount()            { return notificationCount; }

    public String getUsername()                  { return username; }
    public String getDisplayName()               { return displayName; }
    public void setDisplayName(String name)      { this.displayName = name.trim(); }
    public String getPassword()                  { return password; }
    public List<String> getSubmittedSnippetIds() { return submittedSnippetIds; }
    public List<String> getReviewedSnippetIds()  { return reviewedSnippetIds; }

    @Override
    public String toString() {
        return displayName + " (@" + username + ")";
    }
}
