import { EditorView } from "@codemirror/view";
import { helix, commands } from "codemirror-helix";

import {jsonLanguage} from "@codemirror/lang-json"
import {autocompletion} from "@codemirror/autocomplete"
// import { markdown } from '@codemirror/lang-markdown'
import { javascript } from "@codemirror/lang-javascript";

import {  ViewPlugin, lineNumbers } from "@codemirror/view";
import { tokyoNightStorm } from '@fsegurai/codemirror-theme-tokyo-night-storm'

const customCommands = commands.of([
  {
    name: "save",
    aliases: ["s", "sv"],
    help: "Save the document to the cloud",
    handler(view, args) {
      console.log("save?" )
    },
  },
]);

const view = new EditorView({
  doc: "",
  extensions: [helix(
    {
          config: {"editor.cursor-shape.insert":"bar"},
        }

  ), customCommands,tokyoNightStorm,lineNumbers(),javascript(),autocompletion(),],
  parent: document.querySelector("#editor"),

        
});

