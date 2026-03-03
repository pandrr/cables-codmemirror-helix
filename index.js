import { EditorView } from "@codemirror/view";
import {Transaction,Extension, EditorState} from "@codemirror/state"
import { helix, commands } from "codemirror-helix";

import {jsonLanguage} from "@codemirror/lang-json"
import {autocompletion} from "@codemirror/autocomplete"
// import { markdown } from '@codemirror/lang-markdown'
import { javascript } from "@codemirror/lang-javascript";

import { basicDark } from 'cm6-theme-basic-dark'
import {  ViewPlugin, lineNumbers } from "@codemirror/view";
// import { tokyoNightStorm } from '@fsegurai/codemirror-theme-tokyo-night-storm'


const customCommands = commands.of([
  {
    name: "save",
    aliases: ["s", "sv"],
    help: "Save the document to the cloud",
    handler(view, args) {

      const content = view.state.doc.toString();
      console.log("save?",content )

    },
  },
]);

window.startCm=(parent,options)=>{
  
const  extensions= []
if(options.helix)
  extensions.push(helix(
    {
      config: {"editor.cursor-shape.insert":"bar"},
    }));

extensions.push(customCommands)
extensions.push(basicDark)
extensions.push(lineNumbers())
extensions.push(javascript())
extensions.push(autocompletion())

const view = new EditorView(
  {
    parent: parent,
    extensions: extensions,
    doc: options.content||"",
  });

return {
  getContent:()=>
  {
      const content = view.state.doc.toString();
      return content
  },
  setContent:
  (c)=>
  {
    view.dispatch(
      {
        changes: { from: 0, to: view.state.doc.length, insert: c },
        annotations: Transaction.addToHistory.of(false),
      });
  }
}
}

