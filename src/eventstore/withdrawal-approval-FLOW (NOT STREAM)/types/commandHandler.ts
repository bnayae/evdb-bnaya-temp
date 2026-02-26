import IEvDbStreamStore from "@eventualize/types/store/IEvDbStreamStore";
import type { Command } from "./command.js";

/**
 * Generic command handler type.
 *
 * TCommand — the specific command type (must satisfy Command)
 * TStream  — the concrete stream type (carries typed appendEvent methods)
 *
 * Returns void because side effects (event appending) happen on the stream.
 */
export type CommandHandler<
  TCommand extends Command,
  TStream extends IEvDbStreamStore, // Bnaya: extends IEvDbStreamStores
> = (stream: TStream, command: TCommand) => void;

// Bnaya: It is posible that command will operate over multiple swimlanes, i.e. multiple streams. 
//        that means that we might not need this abstraction and let the code generate the command fit for the event modeling.