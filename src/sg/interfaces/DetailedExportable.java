package sg.interfaces;

/**
 * Extends Exportable — adds a detailed version of the report.
 * Module 3 — Extending interfaces.
 */
public interface DetailedExportable extends Exportable {
    String toDetailedReport();
}
