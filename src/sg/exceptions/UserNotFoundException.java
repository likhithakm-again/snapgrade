package sg.exceptions;

/**
 * Thrown when a username doesn't exist in the current session.
 * Module 4 — Custom exception.
 */
public class UserNotFoundException extends Exception {
    public UserNotFoundException(String username) {
        super("User '" + username + "' not found. Please register first.");
    }
}
