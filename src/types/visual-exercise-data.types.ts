/**
 * Visual Exercise Data Types
 * 
 * Type definitions for Priority 2 visual exercise components
 */

/**
 * Visual Array Question Data
 * 
 * Grid arrays for multiplication (rows × columns)
 * 
 * @example
 * ```json
 * {
 *   "rows": 3,
 *   "cols": 4,
 *   "emoji": "🌟",
 *   "showMultiplication": true,
 *   "options": [10, 11, 12, 13]
 * }
 * ```
 */
export interface VisualArrayData {
  /** Number of rows in the grid (1-5) */
  rows: number;
  /** Number of columns in the grid (1-5) */
  cols: number;
  /** Emoji or symbol to display in each cell */
  emoji: string;
  /** Whether to show multiplication notation above the array */
  showMultiplication?: boolean;
  /** Answer options for the question */
  options: number[];
}

/**
 * Fraction Visual Question Data
 * 
 * Pizza/bar fraction diagrams for visual fraction selection
 * 
 * @example
 * ```json
 * {
 *   "fractionType": "pizza",
 *   "numerator": 1,
 *   "denominator": 2,
 *   "shaded": 1,
 *   "options": ["½", "¼", "¾", "⅓"]
 * }
 * ```
 */
export interface FractionVisualData {
  /** Type of visual representation */
  fractionType: 'pizza' | 'bar';
  /** Numerator of the fraction */
  numerator: number;
  /** Denominator of the fraction (2-8) */
  denominator: number;
  /** Number of parts to shade */
  shaded: number;
  /** Answer options (fraction strings) */
  options: string[];
}

/**
 * Number Line Question Data
 * 
 * Visual number line with jumps for addition/subtraction
 * 
 * @example
 * ```json
 * {
 *   "start": 5,
 *   "jump": 3,
 *   "operation": "+",
 *   "range": [0, 20],
 *   "options": [7, 8, 9, 10]
 * }
 * ```
 */
export interface NumberLineData {
  /** Starting point on the number line */
  start: number;
  /** Jump amount (always positive, direction determined by operation) */
  jump: number;
  /** Operation to perform */
  operation: '+' | '-';
  /** Range of the number line [min, max] */
  range: [number, number];
  /** Answer options for the question */
  options: number[];
}

/**
 * Union type for all Priority 2 visual exercise data
 */
export type Priority2VisualData = 
  | VisualArrayData 
  | FractionVisualData 
  | NumberLineData;
