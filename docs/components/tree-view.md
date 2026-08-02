# Tree View

A file-tree style hierarchy, authored as nested markup. Each node is a `branch`
(has children) or an `item` (leaf), carrying `data-value`; a branch's children
live in its `branch-content`. stimulus-zag builds the Zag tree collection from the
structure.

<Demo src="tree-view" />

<<< ../demos/tree-view.html

## Parts

`root`, `label`, `tree`, `branch`, `branch-control`,
`branch-trigger`, `branch-content`, `branch-text`, `branch-indicator`,
`branch-indent-guide`, `item`, `item-text`, `item-indicator`.

## Values

| Attribute                                     | Type    | Default    | Description                        |
| --------------------------------------------- | ------- | ---------- | ---------------------------------- |
| `data-zag-tree-view-expanded-value`        | Array   | `[]`       | Branch values expanded by default. |
| `data-zag-tree-view-selected-value`        | Array   | `[]`       | Node values selected by default.   |
| `data-zag-tree-view-selection-mode-value`  | String  | `"single"` | `"single"` or `"multiple"`.        |
| `data-zag-tree-view-expand-on-click-value` | Boolean | `true`     | Expand a branch by clicking it.    |

## Events

Emits `zag-tree-view:expanded-change` (`{ expandedValue }`) and
`:selection-change` (`{ selectedValue }`).

## Programmatic control

`expanded` (getter), `selected` (getter),
`expand(values?)`, `collapse(values?)`, `select(values)`.
