package sg.model;

import java.io.Serializable;

public abstract class Submission implements Serializable {
    private static final long serialVersionUID = 1L;

    private final String submissionId;
    private final String submittedBy;      // username
    private final long timestamp;          // System.currentTimeMillis()
    private String tag;                    // e.g. "sorting", "recursion"

    
    public Submission(String submissionId, String submittedBy, String tag) {
        this.submissionId = submissionId;
        this.submittedBy = submittedBy;
        this.tag = tag;
        this.timestamp = System.currentTimeMillis();
    }

    public Submission(String submissionId, String submittedBy) {
        this(submissionId, submittedBy, "general");   // delegates using this()
    }

    
    public abstract String generateSummary();

   
    public String getSubmissionId() { return submissionId; }
    public String getSubmittedBy()  { return submittedBy; }
    public long getTimestamp()      { return timestamp; }
    public String getTag()          { return tag; }
    public void setTag(String tag)  { this.tag = tag; }

    @Override
    public String toString() {
        return "[" + submissionId + "] by " + submittedBy + " | tag: " + tag;
    }
}
