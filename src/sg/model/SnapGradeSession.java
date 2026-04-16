package sg.model;

import java.io.Serializable;
import java.util.*;


public class SnapGradeSession implements Serializable {
    private static final long serialVersionUID = 1L;

    // username → User object
    private final Map<String, User> users;

    // snippetId → CodeSnippet object
    private final Map<String, CodeSnippet> snippets;

    // tag → List of snippet IDs (for fast tag-based search) 
    private final Map<String, List<String>> tagIndex;

    private int snippetCounter;   // used to generate unique IDs
    private int reviewCounter;

    public SnapGradeSession() {
        this.users          = new HashMap<>();
        this.snippets       = new HashMap<>();
        this.tagIndex       = new HashMap<>();
        this.snippetCounter = 1;
        this.reviewCounter  = 1;
    }

    // --- User management ---
    public void addUser(User user) {
        users.put(user.getUsername(), user);
    }

    public User getUser(String username) {
        return users.get(username.toLowerCase().trim());
    }

    public boolean userExists(String username) {
        return users.containsKey(username.toLowerCase().trim());
    }

    public Collection<User> getAllUsers() {
        return users.values();
    }

    // --- Snippet management ---
    public String generateSnippetId() {
        return "SNP-" + String.format("%03d", snippetCounter++);
    }

    public String generateReviewId() {
        return "REV-" + String.format("%03d", reviewCounter++);
    }

    public void addSnippet(CodeSnippet snippet) {
        snippets.put(snippet.getSubmissionId(), snippet);
        // update tag index
        String tag = snippet.getTag().toLowerCase();
        tagIndex.computeIfAbsent(tag, k -> new ArrayList<>())
                .add(snippet.getSubmissionId());
    }

    public CodeSnippet getSnippet(String snippetId) {
        return snippets.get(snippetId);
    }

    public Collection<CodeSnippet> getAllSnippets() {
        return snippets.values();
    }

    // hashmap lookup
    public List<CodeSnippet> searchByTag(String tag) {
        List<String> ids = tagIndex.getOrDefault(tag.toLowerCase(), new ArrayList<>());
        List<CodeSnippet> result = new ArrayList<>();
        for (String id : ids) result.add(snippets.get(id));
        return result;
    }

    // treemap sorted by average rating (highest first) → leaderboard
    public TreeMap<Double, List<String>> getLeaderboard() {
        // rating → list of usernames with that rating (handles ties)
        TreeMap<Double, List<String>> board = new TreeMap<>(Collections.reverseOrder());
        for (User u : users.values()) {
            double avg = getAverageRatingForUser(u.getUsername());
            board.computeIfAbsent(avg, k -> new ArrayList<>()).add(u.getDisplayName());
        }
        return board;
    }

    public double getAverageRatingForUser(String username) {
        double total = 0;
        int count = 0;
        for (CodeSnippet s : snippets.values()) {
            if (s.getSubmittedBy().equals(username) && s.getReviewCount() > 0) {
                total += s.getAverageRating();
                count++;
            }
        }
        return count == 0 ? 0.0 : Math.round((total / count) * 10.0) / 10.0;
    }

    // priority queue  
    public PriorityQueue<CodeSnippet> getReviewQueue(String currentUsername) {
        // Min-heap: fewest reviews first = most needs attention
        PriorityQueue<CodeSnippet> queue = new PriorityQueue<>(
            Comparator.comparingInt(CodeSnippet::getReviewCount)
        );
        for (CodeSnippet s : snippets.values()) {
           
            if (!s.getSubmittedBy().equals(currentUsername)) {
                User u = getUser(currentUsername);
                if (u != null && !u.hasReviewed(s.getSubmissionId())) {
                    queue.add(s);
                }
            }
        }
        return queue;
    }

    public int getSnippetCount() { return snippets.size(); }
    public int getUserCount()    { return users.size(); }
    public Set<String> getAllTags() { return tagIndex.keySet(); }
}
