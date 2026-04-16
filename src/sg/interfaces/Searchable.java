package sg.interfaces;

import sg.model.CodeSnippet;
import java.util.ArrayList;

// MODULE 3: Interface with variable (constant) and method
public interface Searchable {

    // MODULE 3: Variable in interface - implicitly public static final
    int MAX_SEARCH_RESULTS = 10;

    ArrayList<CodeSnippet> searchByTag(String tag);
    ArrayList<CodeSnippet> searchByAuthor(String username);
}
