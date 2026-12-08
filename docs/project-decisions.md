# Project decisions and rulings

This file records explicit project rulings. It is not a replacement for the original rules text.

1. **Variable chart symbol:** A symbol extracted as `?` in some OCR/text output represents the variable `x`, calculated from game conditions and potentially positive or negative.
2. **Map boundaries and bridges:** Black lines and rivers define areas. A bridge straddling a zone permits movement into either zone. Verify the exact implementation against the map and rules transcription.
3. **End-of-Rally free rally:** Follow the Player Aid Card wording: British Artillery and Combat Units with no more than 5 Fatigued DF rally for free. Threshold: `≤ 5`.
4. **Turn 2 Convoy instruction:** The scenario instruction to activate Area 24 and assault Area 05 is a scenario-specific exception. It does not create a general permission for AF 0 units to lead assaults.
5. **Bridge data:** The supplied bridge connections are bridge links only, not general land adjacency. Treat links as bidirectional and deduplicate repeated entries.
6. **Implementation approach (8 December 2026):** Begin incremental prototype development before the full transcription is complete. Implement only established facts and explicit user rulings; leave uncertain mechanics visibly unimplemented. Each rules mechanic must be traceable to a source or user ruling and covered by tests where practical.

Add new rulings with their date/context and retain the exact user-approved wording wherever practical.
