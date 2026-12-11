// Part 2 cast variants: her without her bag (Kyle carries it), her friend at dismissal is stuA.
'use strict';
CAST.herNP = Object.assign({}, CAST.her, { outfit: Object.assign({}, CAST.her.outfit, { pack: undefined, packTrim: undefined }) });
