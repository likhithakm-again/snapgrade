package sg.exceptions;

/**
 * Thrown when a saved session file cannot be deserialized correctly.
 * Module 4 — Custom exception for file/serialization errors.
 */
public class SessionCorruptedException extends Exception {
    public SessionCorruptedException(String filepath) {
        super("Session file is corrupted or incompatible: " + filepath);
    }
}
