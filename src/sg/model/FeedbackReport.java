package sg.model;

import sg.interfaces.Exportable;
import java.io.Serializable;
import java.util.ArrayList;


public class FeedbackReport implements Exportable, Serializable {
    private static final long serialVersionUID = 5L;

    private final String owner;
    private final String generatedAt;
    private final ArrayList<CodeSnippet> snippets;

    public FeedbackReport(String owner, String generatedAt, ArrayList<CodeSnippet> snippets) {
        this.owner       = owner;
        this.generatedAt = generatedAt;
        this.snippets    = snippets;
    }

    @Override
    public String toReport() {
        StringBuilder sb = new StringBuilder();
        sb.append("========================================\n");
        sb.append("  SnapGrade Feedback Report\n");
        sb.append("  User     : ").append(owner).append("\n");
        sb.append("  Generated: ").append(generatedAt).append("\n");
        sb.append("========================================\n\n");

        if (snippets.isEmpty()) {
            sb.append("No submissions found.\n");
            return sb.toString();
        }

        for (CodeSnippet s : snippets) {
            sb.append(s.toDetailedReport()).append("\n");
        }
        return sb.toString();
    }

    public String getOwner()       { return owner; }
    public String getGeneratedAt() { return generatedAt; }
}
