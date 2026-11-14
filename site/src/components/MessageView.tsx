import { Trash } from "lucide-solid";
import { Show } from "solid-js";
import { Message } from "~/lib/types/client/message";

function MessageTools() {
  return (
    <div class="absolute right-2 -top-4 z-2 hidden group-hover:flex gap-0.5 p-1 bg-card border border-accent rounded-sm">
      <button class="size-6 rounded-xs text-red hover:bg-accent">
        <Trash class="size-4 m-auto" />
      </button>
    </div>
  );
}

export default function MessageView(props: {
  message: Message;
  doGroup: boolean;
  i: number;
}) {
  const { message, doGroup, i } = props;

  return (
    <Show
      when={!doGroup}
      fallback={
        <div class="group relative pl-16 pr-4 hover:bg-hover">
          <p class="text-fg">{message.content}</p>
          <MessageTools />
        </div>
      }
    >
      <div
        class="group relative flex hover:bg-hover px-4 py-1"
        classList={{ "mt-2": i > 0 }}
      >
        <span class="bg-accent rounded-xs size-10 mr-2 justify-center items-center flex font-bold">
          {message.author.displayName[0].toUpperCase()}
        </span>

        <div class="flex flex-col">
          <p class="text-white leading-4.5 font-semibold">
            {message.author.displayName}
          </p>
          <p class="text-fg">{message.content}</p>
        </div>

        <MessageTools />
      </div>
    </Show>
  );
}
