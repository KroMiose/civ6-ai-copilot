import { createRequire } from "node:module"; const require = createRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/commander/lib/error.js
var require_error = __commonJS({
  "node_modules/commander/lib/error.js"(exports) {
    var CommanderError2 = class extends Error {
      /**
       * Constructs the CommanderError class
       * @param {number} exitCode suggested exit code which could be used with process.exit
       * @param {string} code an id string representing the error
       * @param {string} message human-readable description of the error
       */
      constructor(exitCode, code, message) {
        super(message);
        Error.captureStackTrace(this, this.constructor);
        this.name = this.constructor.name;
        this.code = code;
        this.exitCode = exitCode;
        this.nestedError = void 0;
      }
    };
    var InvalidArgumentError2 = class extends CommanderError2 {
      /**
       * Constructs the InvalidArgumentError class
       * @param {string} [message] explanation of why argument is invalid
       */
      constructor(message) {
        super(1, "commander.invalidArgument", message);
        Error.captureStackTrace(this, this.constructor);
        this.name = this.constructor.name;
      }
    };
    exports.CommanderError = CommanderError2;
    exports.InvalidArgumentError = InvalidArgumentError2;
  }
});

// node_modules/commander/lib/argument.js
var require_argument = __commonJS({
  "node_modules/commander/lib/argument.js"(exports) {
    var { InvalidArgumentError: InvalidArgumentError2 } = require_error();
    var Argument2 = class {
      /**
       * Initialize a new command argument with the given name and description.
       * The default is that the argument is required, and you can explicitly
       * indicate this with <> around the name. Put [] around the name for an optional argument.
       *
       * @param {string} name
       * @param {string} [description]
       */
      constructor(name, description) {
        this.description = description || "";
        this.variadic = false;
        this.parseArg = void 0;
        this.defaultValue = void 0;
        this.defaultValueDescription = void 0;
        this.argChoices = void 0;
        switch (name[0]) {
          case "<":
            this.required = true;
            this._name = name.slice(1, -1);
            break;
          case "[":
            this.required = false;
            this._name = name.slice(1, -1);
            break;
          default:
            this.required = true;
            this._name = name;
            break;
        }
        if (this._name.length > 3 && this._name.slice(-3) === "...") {
          this.variadic = true;
          this._name = this._name.slice(0, -3);
        }
      }
      /**
       * Return argument name.
       *
       * @return {string}
       */
      name() {
        return this._name;
      }
      /**
       * @package
       */
      _concatValue(value, previous) {
        if (previous === this.defaultValue || !Array.isArray(previous)) {
          return [value];
        }
        return previous.concat(value);
      }
      /**
       * Set the default value, and optionally supply the description to be displayed in the help.
       *
       * @param {*} value
       * @param {string} [description]
       * @return {Argument}
       */
      default(value, description) {
        this.defaultValue = value;
        this.defaultValueDescription = description;
        return this;
      }
      /**
       * Set the custom handler for processing CLI command arguments into argument values.
       *
       * @param {Function} [fn]
       * @return {Argument}
       */
      argParser(fn) {
        this.parseArg = fn;
        return this;
      }
      /**
       * Only allow argument value to be one of choices.
       *
       * @param {string[]} values
       * @return {Argument}
       */
      choices(values) {
        this.argChoices = values.slice();
        this.parseArg = (arg, previous) => {
          if (!this.argChoices.includes(arg)) {
            throw new InvalidArgumentError2(
              `Allowed choices are ${this.argChoices.join(", ")}.`
            );
          }
          if (this.variadic) {
            return this._concatValue(arg, previous);
          }
          return arg;
        };
        return this;
      }
      /**
       * Make argument required.
       *
       * @returns {Argument}
       */
      argRequired() {
        this.required = true;
        return this;
      }
      /**
       * Make argument optional.
       *
       * @returns {Argument}
       */
      argOptional() {
        this.required = false;
        return this;
      }
    };
    function humanReadableArgName(arg) {
      const nameOutput = arg.name() + (arg.variadic === true ? "..." : "");
      return arg.required ? "<" + nameOutput + ">" : "[" + nameOutput + "]";
    }
    exports.Argument = Argument2;
    exports.humanReadableArgName = humanReadableArgName;
  }
});

// node_modules/commander/lib/help.js
var require_help = __commonJS({
  "node_modules/commander/lib/help.js"(exports) {
    var { humanReadableArgName } = require_argument();
    var Help2 = class {
      constructor() {
        this.helpWidth = void 0;
        this.sortSubcommands = false;
        this.sortOptions = false;
        this.showGlobalOptions = false;
      }
      /**
       * Get an array of the visible subcommands. Includes a placeholder for the implicit help command, if there is one.
       *
       * @param {Command} cmd
       * @returns {Command[]}
       */
      visibleCommands(cmd) {
        const visibleCommands = cmd.commands.filter((cmd2) => !cmd2._hidden);
        const helpCommand = cmd._getHelpCommand();
        if (helpCommand && !helpCommand._hidden) {
          visibleCommands.push(helpCommand);
        }
        if (this.sortSubcommands) {
          visibleCommands.sort((a, b) => {
            return a.name().localeCompare(b.name());
          });
        }
        return visibleCommands;
      }
      /**
       * Compare options for sort.
       *
       * @param {Option} a
       * @param {Option} b
       * @returns {number}
       */
      compareOptions(a, b) {
        const getSortKey = (option) => {
          return option.short ? option.short.replace(/^-/, "") : option.long.replace(/^--/, "");
        };
        return getSortKey(a).localeCompare(getSortKey(b));
      }
      /**
       * Get an array of the visible options. Includes a placeholder for the implicit help option, if there is one.
       *
       * @param {Command} cmd
       * @returns {Option[]}
       */
      visibleOptions(cmd) {
        const visibleOptions = cmd.options.filter((option) => !option.hidden);
        const helpOption = cmd._getHelpOption();
        if (helpOption && !helpOption.hidden) {
          const removeShort = helpOption.short && cmd._findOption(helpOption.short);
          const removeLong = helpOption.long && cmd._findOption(helpOption.long);
          if (!removeShort && !removeLong) {
            visibleOptions.push(helpOption);
          } else if (helpOption.long && !removeLong) {
            visibleOptions.push(
              cmd.createOption(helpOption.long, helpOption.description)
            );
          } else if (helpOption.short && !removeShort) {
            visibleOptions.push(
              cmd.createOption(helpOption.short, helpOption.description)
            );
          }
        }
        if (this.sortOptions) {
          visibleOptions.sort(this.compareOptions);
        }
        return visibleOptions;
      }
      /**
       * Get an array of the visible global options. (Not including help.)
       *
       * @param {Command} cmd
       * @returns {Option[]}
       */
      visibleGlobalOptions(cmd) {
        if (!this.showGlobalOptions) return [];
        const globalOptions = [];
        for (let ancestorCmd = cmd.parent; ancestorCmd; ancestorCmd = ancestorCmd.parent) {
          const visibleOptions = ancestorCmd.options.filter(
            (option) => !option.hidden
          );
          globalOptions.push(...visibleOptions);
        }
        if (this.sortOptions) {
          globalOptions.sort(this.compareOptions);
        }
        return globalOptions;
      }
      /**
       * Get an array of the arguments if any have a description.
       *
       * @param {Command} cmd
       * @returns {Argument[]}
       */
      visibleArguments(cmd) {
        if (cmd._argsDescription) {
          cmd.registeredArguments.forEach((argument) => {
            argument.description = argument.description || cmd._argsDescription[argument.name()] || "";
          });
        }
        if (cmd.registeredArguments.find((argument) => argument.description)) {
          return cmd.registeredArguments;
        }
        return [];
      }
      /**
       * Get the command term to show in the list of subcommands.
       *
       * @param {Command} cmd
       * @returns {string}
       */
      subcommandTerm(cmd) {
        const args = cmd.registeredArguments.map((arg) => humanReadableArgName(arg)).join(" ");
        return cmd._name + (cmd._aliases[0] ? "|" + cmd._aliases[0] : "") + (cmd.options.length ? " [options]" : "") + // simplistic check for non-help option
        (args ? " " + args : "");
      }
      /**
       * Get the option term to show in the list of options.
       *
       * @param {Option} option
       * @returns {string}
       */
      optionTerm(option) {
        return option.flags;
      }
      /**
       * Get the argument term to show in the list of arguments.
       *
       * @param {Argument} argument
       * @returns {string}
       */
      argumentTerm(argument) {
        return argument.name();
      }
      /**
       * Get the longest command term length.
       *
       * @param {Command} cmd
       * @param {Help} helper
       * @returns {number}
       */
      longestSubcommandTermLength(cmd, helper) {
        return helper.visibleCommands(cmd).reduce((max, command) => {
          return Math.max(max, helper.subcommandTerm(command).length);
        }, 0);
      }
      /**
       * Get the longest option term length.
       *
       * @param {Command} cmd
       * @param {Help} helper
       * @returns {number}
       */
      longestOptionTermLength(cmd, helper) {
        return helper.visibleOptions(cmd).reduce((max, option) => {
          return Math.max(max, helper.optionTerm(option).length);
        }, 0);
      }
      /**
       * Get the longest global option term length.
       *
       * @param {Command} cmd
       * @param {Help} helper
       * @returns {number}
       */
      longestGlobalOptionTermLength(cmd, helper) {
        return helper.visibleGlobalOptions(cmd).reduce((max, option) => {
          return Math.max(max, helper.optionTerm(option).length);
        }, 0);
      }
      /**
       * Get the longest argument term length.
       *
       * @param {Command} cmd
       * @param {Help} helper
       * @returns {number}
       */
      longestArgumentTermLength(cmd, helper) {
        return helper.visibleArguments(cmd).reduce((max, argument) => {
          return Math.max(max, helper.argumentTerm(argument).length);
        }, 0);
      }
      /**
       * Get the command usage to be displayed at the top of the built-in help.
       *
       * @param {Command} cmd
       * @returns {string}
       */
      commandUsage(cmd) {
        let cmdName = cmd._name;
        if (cmd._aliases[0]) {
          cmdName = cmdName + "|" + cmd._aliases[0];
        }
        let ancestorCmdNames = "";
        for (let ancestorCmd = cmd.parent; ancestorCmd; ancestorCmd = ancestorCmd.parent) {
          ancestorCmdNames = ancestorCmd.name() + " " + ancestorCmdNames;
        }
        return ancestorCmdNames + cmdName + " " + cmd.usage();
      }
      /**
       * Get the description for the command.
       *
       * @param {Command} cmd
       * @returns {string}
       */
      commandDescription(cmd) {
        return cmd.description();
      }
      /**
       * Get the subcommand summary to show in the list of subcommands.
       * (Fallback to description for backwards compatibility.)
       *
       * @param {Command} cmd
       * @returns {string}
       */
      subcommandDescription(cmd) {
        return cmd.summary() || cmd.description();
      }
      /**
       * Get the option description to show in the list of options.
       *
       * @param {Option} option
       * @return {string}
       */
      optionDescription(option) {
        const extraInfo = [];
        if (option.argChoices) {
          extraInfo.push(
            // use stringify to match the display of the default value
            `choices: ${option.argChoices.map((choice) => JSON.stringify(choice)).join(", ")}`
          );
        }
        if (option.defaultValue !== void 0) {
          const showDefault = option.required || option.optional || option.isBoolean() && typeof option.defaultValue === "boolean";
          if (showDefault) {
            extraInfo.push(
              `default: ${option.defaultValueDescription || JSON.stringify(option.defaultValue)}`
            );
          }
        }
        if (option.presetArg !== void 0 && option.optional) {
          extraInfo.push(`preset: ${JSON.stringify(option.presetArg)}`);
        }
        if (option.envVar !== void 0) {
          extraInfo.push(`env: ${option.envVar}`);
        }
        if (extraInfo.length > 0) {
          return `${option.description} (${extraInfo.join(", ")})`;
        }
        return option.description;
      }
      /**
       * Get the argument description to show in the list of arguments.
       *
       * @param {Argument} argument
       * @return {string}
       */
      argumentDescription(argument) {
        const extraInfo = [];
        if (argument.argChoices) {
          extraInfo.push(
            // use stringify to match the display of the default value
            `choices: ${argument.argChoices.map((choice) => JSON.stringify(choice)).join(", ")}`
          );
        }
        if (argument.defaultValue !== void 0) {
          extraInfo.push(
            `default: ${argument.defaultValueDescription || JSON.stringify(argument.defaultValue)}`
          );
        }
        if (extraInfo.length > 0) {
          const extraDescripton = `(${extraInfo.join(", ")})`;
          if (argument.description) {
            return `${argument.description} ${extraDescripton}`;
          }
          return extraDescripton;
        }
        return argument.description;
      }
      /**
       * Generate the built-in help text.
       *
       * @param {Command} cmd
       * @param {Help} helper
       * @returns {string}
       */
      formatHelp(cmd, helper) {
        const termWidth = helper.padWidth(cmd, helper);
        const helpWidth = helper.helpWidth || 80;
        const itemIndentWidth = 2;
        const itemSeparatorWidth = 2;
        function formatItem(term, description) {
          if (description) {
            const fullText = `${term.padEnd(termWidth + itemSeparatorWidth)}${description}`;
            return helper.wrap(
              fullText,
              helpWidth - itemIndentWidth,
              termWidth + itemSeparatorWidth
            );
          }
          return term;
        }
        function formatList(textArray) {
          return textArray.join("\n").replace(/^/gm, " ".repeat(itemIndentWidth));
        }
        let output = [`Usage: ${helper.commandUsage(cmd)}`, ""];
        const commandDescription = helper.commandDescription(cmd);
        if (commandDescription.length > 0) {
          output = output.concat([
            helper.wrap(commandDescription, helpWidth, 0),
            ""
          ]);
        }
        const argumentList = helper.visibleArguments(cmd).map((argument) => {
          return formatItem(
            helper.argumentTerm(argument),
            helper.argumentDescription(argument)
          );
        });
        if (argumentList.length > 0) {
          output = output.concat(["Arguments:", formatList(argumentList), ""]);
        }
        const optionList = helper.visibleOptions(cmd).map((option) => {
          return formatItem(
            helper.optionTerm(option),
            helper.optionDescription(option)
          );
        });
        if (optionList.length > 0) {
          output = output.concat(["Options:", formatList(optionList), ""]);
        }
        if (this.showGlobalOptions) {
          const globalOptionList = helper.visibleGlobalOptions(cmd).map((option) => {
            return formatItem(
              helper.optionTerm(option),
              helper.optionDescription(option)
            );
          });
          if (globalOptionList.length > 0) {
            output = output.concat([
              "Global Options:",
              formatList(globalOptionList),
              ""
            ]);
          }
        }
        const commandList = helper.visibleCommands(cmd).map((cmd2) => {
          return formatItem(
            helper.subcommandTerm(cmd2),
            helper.subcommandDescription(cmd2)
          );
        });
        if (commandList.length > 0) {
          output = output.concat(["Commands:", formatList(commandList), ""]);
        }
        return output.join("\n");
      }
      /**
       * Calculate the pad width from the maximum term length.
       *
       * @param {Command} cmd
       * @param {Help} helper
       * @returns {number}
       */
      padWidth(cmd, helper) {
        return Math.max(
          helper.longestOptionTermLength(cmd, helper),
          helper.longestGlobalOptionTermLength(cmd, helper),
          helper.longestSubcommandTermLength(cmd, helper),
          helper.longestArgumentTermLength(cmd, helper)
        );
      }
      /**
       * Wrap the given string to width characters per line, with lines after the first indented.
       * Do not wrap if insufficient room for wrapping (minColumnWidth), or string is manually formatted.
       *
       * @param {string} str
       * @param {number} width
       * @param {number} indent
       * @param {number} [minColumnWidth=40]
       * @return {string}
       *
       */
      wrap(str, width, indent2, minColumnWidth = 40) {
        const indents = " \\f\\t\\v\xA0\u1680\u2000-\u200A\u202F\u205F\u3000\uFEFF";
        const manualIndent = new RegExp(`[\\n][${indents}]+`);
        if (str.match(manualIndent)) return str;
        const columnWidth = width - indent2;
        if (columnWidth < minColumnWidth) return str;
        const leadingStr = str.slice(0, indent2);
        const columnText = str.slice(indent2).replace("\r\n", "\n");
        const indentString = " ".repeat(indent2);
        const zeroWidthSpace = "\u200B";
        const breaks = `\\s${zeroWidthSpace}`;
        const regex = new RegExp(
          `
|.{1,${columnWidth - 1}}([${breaks}]|$)|[^${breaks}]+?([${breaks}]|$)`,
          "g"
        );
        const lines = columnText.match(regex) || [];
        return leadingStr + lines.map((line, i) => {
          if (line === "\n") return "";
          return (i > 0 ? indentString : "") + line.trimEnd();
        }).join("\n");
      }
    };
    exports.Help = Help2;
  }
});

// node_modules/commander/lib/option.js
var require_option = __commonJS({
  "node_modules/commander/lib/option.js"(exports) {
    var { InvalidArgumentError: InvalidArgumentError2 } = require_error();
    var Option2 = class {
      /**
       * Initialize a new `Option` with the given `flags` and `description`.
       *
       * @param {string} flags
       * @param {string} [description]
       */
      constructor(flags, description) {
        this.flags = flags;
        this.description = description || "";
        this.required = flags.includes("<");
        this.optional = flags.includes("[");
        this.variadic = /\w\.\.\.[>\]]$/.test(flags);
        this.mandatory = false;
        const optionFlags = splitOptionFlags(flags);
        this.short = optionFlags.shortFlag;
        this.long = optionFlags.longFlag;
        this.negate = false;
        if (this.long) {
          this.negate = this.long.startsWith("--no-");
        }
        this.defaultValue = void 0;
        this.defaultValueDescription = void 0;
        this.presetArg = void 0;
        this.envVar = void 0;
        this.parseArg = void 0;
        this.hidden = false;
        this.argChoices = void 0;
        this.conflictsWith = [];
        this.implied = void 0;
      }
      /**
       * Set the default value, and optionally supply the description to be displayed in the help.
       *
       * @param {*} value
       * @param {string} [description]
       * @return {Option}
       */
      default(value, description) {
        this.defaultValue = value;
        this.defaultValueDescription = description;
        return this;
      }
      /**
       * Preset to use when option used without option-argument, especially optional but also boolean and negated.
       * The custom processing (parseArg) is called.
       *
       * @example
       * new Option('--color').default('GREYSCALE').preset('RGB');
       * new Option('--donate [amount]').preset('20').argParser(parseFloat);
       *
       * @param {*} arg
       * @return {Option}
       */
      preset(arg) {
        this.presetArg = arg;
        return this;
      }
      /**
       * Add option name(s) that conflict with this option.
       * An error will be displayed if conflicting options are found during parsing.
       *
       * @example
       * new Option('--rgb').conflicts('cmyk');
       * new Option('--js').conflicts(['ts', 'jsx']);
       *
       * @param {(string | string[])} names
       * @return {Option}
       */
      conflicts(names2) {
        this.conflictsWith = this.conflictsWith.concat(names2);
        return this;
      }
      /**
       * Specify implied option values for when this option is set and the implied options are not.
       *
       * The custom processing (parseArg) is not called on the implied values.
       *
       * @example
       * program
       *   .addOption(new Option('--log', 'write logging information to file'))
       *   .addOption(new Option('--trace', 'log extra details').implies({ log: 'trace.txt' }));
       *
       * @param {object} impliedOptionValues
       * @return {Option}
       */
      implies(impliedOptionValues) {
        let newImplied = impliedOptionValues;
        if (typeof impliedOptionValues === "string") {
          newImplied = { [impliedOptionValues]: true };
        }
        this.implied = Object.assign(this.implied || {}, newImplied);
        return this;
      }
      /**
       * Set environment variable to check for option value.
       *
       * An environment variable is only used if when processed the current option value is
       * undefined, or the source of the current value is 'default' or 'config' or 'env'.
       *
       * @param {string} name
       * @return {Option}
       */
      env(name) {
        this.envVar = name;
        return this;
      }
      /**
       * Set the custom handler for processing CLI option arguments into option values.
       *
       * @param {Function} [fn]
       * @return {Option}
       */
      argParser(fn) {
        this.parseArg = fn;
        return this;
      }
      /**
       * Whether the option is mandatory and must have a value after parsing.
       *
       * @param {boolean} [mandatory=true]
       * @return {Option}
       */
      makeOptionMandatory(mandatory = true) {
        this.mandatory = !!mandatory;
        return this;
      }
      /**
       * Hide option in help.
       *
       * @param {boolean} [hide=true]
       * @return {Option}
       */
      hideHelp(hide = true) {
        this.hidden = !!hide;
        return this;
      }
      /**
       * @package
       */
      _concatValue(value, previous) {
        if (previous === this.defaultValue || !Array.isArray(previous)) {
          return [value];
        }
        return previous.concat(value);
      }
      /**
       * Only allow option value to be one of choices.
       *
       * @param {string[]} values
       * @return {Option}
       */
      choices(values) {
        this.argChoices = values.slice();
        this.parseArg = (arg, previous) => {
          if (!this.argChoices.includes(arg)) {
            throw new InvalidArgumentError2(
              `Allowed choices are ${this.argChoices.join(", ")}.`
            );
          }
          if (this.variadic) {
            return this._concatValue(arg, previous);
          }
          return arg;
        };
        return this;
      }
      /**
       * Return option name.
       *
       * @return {string}
       */
      name() {
        if (this.long) {
          return this.long.replace(/^--/, "");
        }
        return this.short.replace(/^-/, "");
      }
      /**
       * Return option name, in a camelcase format that can be used
       * as a object attribute key.
       *
       * @return {string}
       */
      attributeName() {
        return camelcase(this.name().replace(/^no-/, ""));
      }
      /**
       * Check if `arg` matches the short or long flag.
       *
       * @param {string} arg
       * @return {boolean}
       * @package
       */
      is(arg) {
        return this.short === arg || this.long === arg;
      }
      /**
       * Return whether a boolean option.
       *
       * Options are one of boolean, negated, required argument, or optional argument.
       *
       * @return {boolean}
       * @package
       */
      isBoolean() {
        return !this.required && !this.optional && !this.negate;
      }
    };
    var DualOptions = class {
      /**
       * @param {Option[]} options
       */
      constructor(options2) {
        this.positiveOptions = /* @__PURE__ */ new Map();
        this.negativeOptions = /* @__PURE__ */ new Map();
        this.dualOptions = /* @__PURE__ */ new Set();
        options2.forEach((option) => {
          if (option.negate) {
            this.negativeOptions.set(option.attributeName(), option);
          } else {
            this.positiveOptions.set(option.attributeName(), option);
          }
        });
        this.negativeOptions.forEach((value, key) => {
          if (this.positiveOptions.has(key)) {
            this.dualOptions.add(key);
          }
        });
      }
      /**
       * Did the value come from the option, and not from possible matching dual option?
       *
       * @param {*} value
       * @param {Option} option
       * @returns {boolean}
       */
      valueFromOption(value, option) {
        const optionKey = option.attributeName();
        if (!this.dualOptions.has(optionKey)) return true;
        const preset = this.negativeOptions.get(optionKey).presetArg;
        const negativeValue = preset !== void 0 ? preset : false;
        return option.negate === (negativeValue === value);
      }
    };
    function camelcase(str) {
      return str.split("-").reduce((str2, word) => {
        return str2 + word[0].toUpperCase() + word.slice(1);
      });
    }
    function splitOptionFlags(flags) {
      let shortFlag;
      let longFlag;
      const flagParts = flags.split(/[ |,]+/);
      if (flagParts.length > 1 && !/^[[<]/.test(flagParts[1]))
        shortFlag = flagParts.shift();
      longFlag = flagParts.shift();
      if (!shortFlag && /^-[^-]$/.test(longFlag)) {
        shortFlag = longFlag;
        longFlag = void 0;
      }
      return { shortFlag, longFlag };
    }
    exports.Option = Option2;
    exports.DualOptions = DualOptions;
  }
});

// node_modules/commander/lib/suggestSimilar.js
var require_suggestSimilar = __commonJS({
  "node_modules/commander/lib/suggestSimilar.js"(exports) {
    var maxDistance = 3;
    function editDistance(a, b) {
      if (Math.abs(a.length - b.length) > maxDistance)
        return Math.max(a.length, b.length);
      const d = [];
      for (let i = 0; i <= a.length; i++) {
        d[i] = [i];
      }
      for (let j = 0; j <= b.length; j++) {
        d[0][j] = j;
      }
      for (let j = 1; j <= b.length; j++) {
        for (let i = 1; i <= a.length; i++) {
          let cost = 1;
          if (a[i - 1] === b[j - 1]) {
            cost = 0;
          } else {
            cost = 1;
          }
          d[i][j] = Math.min(
            d[i - 1][j] + 1,
            // deletion
            d[i][j - 1] + 1,
            // insertion
            d[i - 1][j - 1] + cost
            // substitution
          );
          if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
            d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
          }
        }
      }
      return d[a.length][b.length];
    }
    function suggestSimilar(word, candidates) {
      if (!candidates || candidates.length === 0) return "";
      candidates = Array.from(new Set(candidates));
      const searchingOptions = word.startsWith("--");
      if (searchingOptions) {
        word = word.slice(2);
        candidates = candidates.map((candidate) => candidate.slice(2));
      }
      let similar = [];
      let bestDistance = maxDistance;
      const minSimilarity = 0.4;
      candidates.forEach((candidate) => {
        if (candidate.length <= 1) return;
        const distance = editDistance(word, candidate);
        const length = Math.max(word.length, candidate.length);
        const similarity = (length - distance) / length;
        if (similarity > minSimilarity) {
          if (distance < bestDistance) {
            bestDistance = distance;
            similar = [candidate];
          } else if (distance === bestDistance) {
            similar.push(candidate);
          }
        }
      });
      similar.sort((a, b) => a.localeCompare(b));
      if (searchingOptions) {
        similar = similar.map((candidate) => `--${candidate}`);
      }
      if (similar.length > 1) {
        return `
(Did you mean one of ${similar.join(", ")}?)`;
      }
      if (similar.length === 1) {
        return `
(Did you mean ${similar[0]}?)`;
      }
      return "";
    }
    exports.suggestSimilar = suggestSimilar;
  }
});

// node_modules/commander/lib/command.js
var require_command = __commonJS({
  "node_modules/commander/lib/command.js"(exports) {
    var EventEmitter = __require("node:events").EventEmitter;
    var childProcess = __require("node:child_process");
    var path7 = __require("node:path");
    var fs = __require("node:fs");
    var process2 = __require("node:process");
    var { Argument: Argument2, humanReadableArgName } = require_argument();
    var { CommanderError: CommanderError2 } = require_error();
    var { Help: Help2 } = require_help();
    var { Option: Option2, DualOptions } = require_option();
    var { suggestSimilar } = require_suggestSimilar();
    var Command2 = class _Command extends EventEmitter {
      /**
       * Initialize a new `Command`.
       *
       * @param {string} [name]
       */
      constructor(name) {
        super();
        this.commands = [];
        this.options = [];
        this.parent = null;
        this._allowUnknownOption = false;
        this._allowExcessArguments = true;
        this.registeredArguments = [];
        this._args = this.registeredArguments;
        this.args = [];
        this.rawArgs = [];
        this.processedArgs = [];
        this._scriptPath = null;
        this._name = name || "";
        this._optionValues = {};
        this._optionValueSources = {};
        this._storeOptionsAsProperties = false;
        this._actionHandler = null;
        this._executableHandler = false;
        this._executableFile = null;
        this._executableDir = null;
        this._defaultCommandName = null;
        this._exitCallback = null;
        this._aliases = [];
        this._combineFlagAndOptionalValue = true;
        this._description = "";
        this._summary = "";
        this._argsDescription = void 0;
        this._enablePositionalOptions = false;
        this._passThroughOptions = false;
        this._lifeCycleHooks = {};
        this._showHelpAfterError = false;
        this._showSuggestionAfterError = true;
        this._outputConfiguration = {
          writeOut: (str) => process2.stdout.write(str),
          writeErr: (str) => process2.stderr.write(str),
          getOutHelpWidth: () => process2.stdout.isTTY ? process2.stdout.columns : void 0,
          getErrHelpWidth: () => process2.stderr.isTTY ? process2.stderr.columns : void 0,
          outputError: (str, write) => write(str)
        };
        this._hidden = false;
        this._helpOption = void 0;
        this._addImplicitHelpCommand = void 0;
        this._helpCommand = void 0;
        this._helpConfiguration = {};
      }
      /**
       * Copy settings that are useful to have in common across root command and subcommands.
       *
       * (Used internally when adding a command using `.command()` so subcommands inherit parent settings.)
       *
       * @param {Command} sourceCommand
       * @return {Command} `this` command for chaining
       */
      copyInheritedSettings(sourceCommand) {
        this._outputConfiguration = sourceCommand._outputConfiguration;
        this._helpOption = sourceCommand._helpOption;
        this._helpCommand = sourceCommand._helpCommand;
        this._helpConfiguration = sourceCommand._helpConfiguration;
        this._exitCallback = sourceCommand._exitCallback;
        this._storeOptionsAsProperties = sourceCommand._storeOptionsAsProperties;
        this._combineFlagAndOptionalValue = sourceCommand._combineFlagAndOptionalValue;
        this._allowExcessArguments = sourceCommand._allowExcessArguments;
        this._enablePositionalOptions = sourceCommand._enablePositionalOptions;
        this._showHelpAfterError = sourceCommand._showHelpAfterError;
        this._showSuggestionAfterError = sourceCommand._showSuggestionAfterError;
        return this;
      }
      /**
       * @returns {Command[]}
       * @private
       */
      _getCommandAndAncestors() {
        const result = [];
        for (let command = this; command; command = command.parent) {
          result.push(command);
        }
        return result;
      }
      /**
       * Define a command.
       *
       * There are two styles of command: pay attention to where to put the description.
       *
       * @example
       * // Command implemented using action handler (description is supplied separately to `.command`)
       * program
       *   .command('clone <source> [destination]')
       *   .description('clone a repository into a newly created directory')
       *   .action((source, destination) => {
       *     console.log('clone command called');
       *   });
       *
       * // Command implemented using separate executable file (description is second parameter to `.command`)
       * program
       *   .command('start <service>', 'start named service')
       *   .command('stop [service]', 'stop named service, or all if no name supplied');
       *
       * @param {string} nameAndArgs - command name and arguments, args are `<required>` or `[optional]` and last may also be `variadic...`
       * @param {(object | string)} [actionOptsOrExecDesc] - configuration options (for action), or description (for executable)
       * @param {object} [execOpts] - configuration options (for executable)
       * @return {Command} returns new command for action handler, or `this` for executable command
       */
      command(nameAndArgs, actionOptsOrExecDesc, execOpts) {
        let desc = actionOptsOrExecDesc;
        let opts = execOpts;
        if (typeof desc === "object" && desc !== null) {
          opts = desc;
          desc = null;
        }
        opts = opts || {};
        const [, name, args] = nameAndArgs.match(/([^ ]+) *(.*)/);
        const cmd = this.createCommand(name);
        if (desc) {
          cmd.description(desc);
          cmd._executableHandler = true;
        }
        if (opts.isDefault) this._defaultCommandName = cmd._name;
        cmd._hidden = !!(opts.noHelp || opts.hidden);
        cmd._executableFile = opts.executableFile || null;
        if (args) cmd.arguments(args);
        this._registerCommand(cmd);
        cmd.parent = this;
        cmd.copyInheritedSettings(this);
        if (desc) return this;
        return cmd;
      }
      /**
       * Factory routine to create a new unattached command.
       *
       * See .command() for creating an attached subcommand, which uses this routine to
       * create the command. You can override createCommand to customise subcommands.
       *
       * @param {string} [name]
       * @return {Command} new command
       */
      createCommand(name) {
        return new _Command(name);
      }
      /**
       * You can customise the help with a subclass of Help by overriding createHelp,
       * or by overriding Help properties using configureHelp().
       *
       * @return {Help}
       */
      createHelp() {
        return Object.assign(new Help2(), this.configureHelp());
      }
      /**
       * You can customise the help by overriding Help properties using configureHelp(),
       * or with a subclass of Help by overriding createHelp().
       *
       * @param {object} [configuration] - configuration options
       * @return {(Command | object)} `this` command for chaining, or stored configuration
       */
      configureHelp(configuration) {
        if (configuration === void 0) return this._helpConfiguration;
        this._helpConfiguration = configuration;
        return this;
      }
      /**
       * The default output goes to stdout and stderr. You can customise this for special
       * applications. You can also customise the display of errors by overriding outputError.
       *
       * The configuration properties are all functions:
       *
       *     // functions to change where being written, stdout and stderr
       *     writeOut(str)
       *     writeErr(str)
       *     // matching functions to specify width for wrapping help
       *     getOutHelpWidth()
       *     getErrHelpWidth()
       *     // functions based on what is being written out
       *     outputError(str, write) // used for displaying errors, and not used for displaying help
       *
       * @param {object} [configuration] - configuration options
       * @return {(Command | object)} `this` command for chaining, or stored configuration
       */
      configureOutput(configuration) {
        if (configuration === void 0) return this._outputConfiguration;
        Object.assign(this._outputConfiguration, configuration);
        return this;
      }
      /**
       * Display the help or a custom message after an error occurs.
       *
       * @param {(boolean|string)} [displayHelp]
       * @return {Command} `this` command for chaining
       */
      showHelpAfterError(displayHelp = true) {
        if (typeof displayHelp !== "string") displayHelp = !!displayHelp;
        this._showHelpAfterError = displayHelp;
        return this;
      }
      /**
       * Display suggestion of similar commands for unknown commands, or options for unknown options.
       *
       * @param {boolean} [displaySuggestion]
       * @return {Command} `this` command for chaining
       */
      showSuggestionAfterError(displaySuggestion = true) {
        this._showSuggestionAfterError = !!displaySuggestion;
        return this;
      }
      /**
       * Add a prepared subcommand.
       *
       * See .command() for creating an attached subcommand which inherits settings from its parent.
       *
       * @param {Command} cmd - new subcommand
       * @param {object} [opts] - configuration options
       * @return {Command} `this` command for chaining
       */
      addCommand(cmd, opts) {
        if (!cmd._name) {
          throw new Error(`Command passed to .addCommand() must have a name
- specify the name in Command constructor or using .name()`);
        }
        opts = opts || {};
        if (opts.isDefault) this._defaultCommandName = cmd._name;
        if (opts.noHelp || opts.hidden) cmd._hidden = true;
        this._registerCommand(cmd);
        cmd.parent = this;
        cmd._checkForBrokenPassThrough();
        return this;
      }
      /**
       * Factory routine to create a new unattached argument.
       *
       * See .argument() for creating an attached argument, which uses this routine to
       * create the argument. You can override createArgument to return a custom argument.
       *
       * @param {string} name
       * @param {string} [description]
       * @return {Argument} new argument
       */
      createArgument(name, description) {
        return new Argument2(name, description);
      }
      /**
       * Define argument syntax for command.
       *
       * The default is that the argument is required, and you can explicitly
       * indicate this with <> around the name. Put [] around the name for an optional argument.
       *
       * @example
       * program.argument('<input-file>');
       * program.argument('[output-file]');
       *
       * @param {string} name
       * @param {string} [description]
       * @param {(Function|*)} [fn] - custom argument processing function
       * @param {*} [defaultValue]
       * @return {Command} `this` command for chaining
       */
      argument(name, description, fn, defaultValue) {
        const argument = this.createArgument(name, description);
        if (typeof fn === "function") {
          argument.default(defaultValue).argParser(fn);
        } else {
          argument.default(fn);
        }
        this.addArgument(argument);
        return this;
      }
      /**
       * Define argument syntax for command, adding multiple at once (without descriptions).
       *
       * See also .argument().
       *
       * @example
       * program.arguments('<cmd> [env]');
       *
       * @param {string} names
       * @return {Command} `this` command for chaining
       */
      arguments(names2) {
        names2.trim().split(/ +/).forEach((detail) => {
          this.argument(detail);
        });
        return this;
      }
      /**
       * Define argument syntax for command, adding a prepared argument.
       *
       * @param {Argument} argument
       * @return {Command} `this` command for chaining
       */
      addArgument(argument) {
        const previousArgument = this.registeredArguments.slice(-1)[0];
        if (previousArgument && previousArgument.variadic) {
          throw new Error(
            `only the last argument can be variadic '${previousArgument.name()}'`
          );
        }
        if (argument.required && argument.defaultValue !== void 0 && argument.parseArg === void 0) {
          throw new Error(
            `a default value for a required argument is never used: '${argument.name()}'`
          );
        }
        this.registeredArguments.push(argument);
        return this;
      }
      /**
       * Customise or override default help command. By default a help command is automatically added if your command has subcommands.
       *
       * @example
       *    program.helpCommand('help [cmd]');
       *    program.helpCommand('help [cmd]', 'show help');
       *    program.helpCommand(false); // suppress default help command
       *    program.helpCommand(true); // add help command even if no subcommands
       *
       * @param {string|boolean} enableOrNameAndArgs - enable with custom name and/or arguments, or boolean to override whether added
       * @param {string} [description] - custom description
       * @return {Command} `this` command for chaining
       */
      helpCommand(enableOrNameAndArgs, description) {
        if (typeof enableOrNameAndArgs === "boolean") {
          this._addImplicitHelpCommand = enableOrNameAndArgs;
          return this;
        }
        enableOrNameAndArgs = enableOrNameAndArgs ?? "help [command]";
        const [, helpName, helpArgs] = enableOrNameAndArgs.match(/([^ ]+) *(.*)/);
        const helpDescription = description ?? "display help for command";
        const helpCommand = this.createCommand(helpName);
        helpCommand.helpOption(false);
        if (helpArgs) helpCommand.arguments(helpArgs);
        if (helpDescription) helpCommand.description(helpDescription);
        this._addImplicitHelpCommand = true;
        this._helpCommand = helpCommand;
        return this;
      }
      /**
       * Add prepared custom help command.
       *
       * @param {(Command|string|boolean)} helpCommand - custom help command, or deprecated enableOrNameAndArgs as for `.helpCommand()`
       * @param {string} [deprecatedDescription] - deprecated custom description used with custom name only
       * @return {Command} `this` command for chaining
       */
      addHelpCommand(helpCommand, deprecatedDescription) {
        if (typeof helpCommand !== "object") {
          this.helpCommand(helpCommand, deprecatedDescription);
          return this;
        }
        this._addImplicitHelpCommand = true;
        this._helpCommand = helpCommand;
        return this;
      }
      /**
       * Lazy create help command.
       *
       * @return {(Command|null)}
       * @package
       */
      _getHelpCommand() {
        const hasImplicitHelpCommand = this._addImplicitHelpCommand ?? (this.commands.length && !this._actionHandler && !this._findCommand("help"));
        if (hasImplicitHelpCommand) {
          if (this._helpCommand === void 0) {
            this.helpCommand(void 0, void 0);
          }
          return this._helpCommand;
        }
        return null;
      }
      /**
       * Add hook for life cycle event.
       *
       * @param {string} event
       * @param {Function} listener
       * @return {Command} `this` command for chaining
       */
      hook(event, listener) {
        const allowedValues = ["preSubcommand", "preAction", "postAction"];
        if (!allowedValues.includes(event)) {
          throw new Error(`Unexpected value for event passed to hook : '${event}'.
Expecting one of '${allowedValues.join("', '")}'`);
        }
        if (this._lifeCycleHooks[event]) {
          this._lifeCycleHooks[event].push(listener);
        } else {
          this._lifeCycleHooks[event] = [listener];
        }
        return this;
      }
      /**
       * Register callback to use as replacement for calling process.exit.
       *
       * @param {Function} [fn] optional callback which will be passed a CommanderError, defaults to throwing
       * @return {Command} `this` command for chaining
       */
      exitOverride(fn) {
        if (fn) {
          this._exitCallback = fn;
        } else {
          this._exitCallback = (err) => {
            if (err.code !== "commander.executeSubCommandAsync") {
              throw err;
            } else {
            }
          };
        }
        return this;
      }
      /**
       * Call process.exit, and _exitCallback if defined.
       *
       * @param {number} exitCode exit code for using with process.exit
       * @param {string} code an id string representing the error
       * @param {string} message human-readable description of the error
       * @return never
       * @private
       */
      _exit(exitCode, code, message) {
        if (this._exitCallback) {
          this._exitCallback(new CommanderError2(exitCode, code, message));
        }
        process2.exit(exitCode);
      }
      /**
       * Register callback `fn` for the command.
       *
       * @example
       * program
       *   .command('serve')
       *   .description('start service')
       *   .action(function() {
       *      // do work here
       *   });
       *
       * @param {Function} fn
       * @return {Command} `this` command for chaining
       */
      action(fn) {
        const listener = (args) => {
          const expectedArgsCount = this.registeredArguments.length;
          const actionArgs = args.slice(0, expectedArgsCount);
          if (this._storeOptionsAsProperties) {
            actionArgs[expectedArgsCount] = this;
          } else {
            actionArgs[expectedArgsCount] = this.opts();
          }
          actionArgs.push(this);
          return fn.apply(this, actionArgs);
        };
        this._actionHandler = listener;
        return this;
      }
      /**
       * Factory routine to create a new unattached option.
       *
       * See .option() for creating an attached option, which uses this routine to
       * create the option. You can override createOption to return a custom option.
       *
       * @param {string} flags
       * @param {string} [description]
       * @return {Option} new option
       */
      createOption(flags, description) {
        return new Option2(flags, description);
      }
      /**
       * Wrap parseArgs to catch 'commander.invalidArgument'.
       *
       * @param {(Option | Argument)} target
       * @param {string} value
       * @param {*} previous
       * @param {string} invalidArgumentMessage
       * @private
       */
      _callParseArg(target, value, previous, invalidArgumentMessage) {
        try {
          return target.parseArg(value, previous);
        } catch (err) {
          if (err.code === "commander.invalidArgument") {
            const message = `${invalidArgumentMessage} ${err.message}`;
            this.error(message, { exitCode: err.exitCode, code: err.code });
          }
          throw err;
        }
      }
      /**
       * Check for option flag conflicts.
       * Register option if no conflicts found, or throw on conflict.
       *
       * @param {Option} option
       * @private
       */
      _registerOption(option) {
        const matchingOption = option.short && this._findOption(option.short) || option.long && this._findOption(option.long);
        if (matchingOption) {
          const matchingFlag = option.long && this._findOption(option.long) ? option.long : option.short;
          throw new Error(`Cannot add option '${option.flags}'${this._name && ` to command '${this._name}'`} due to conflicting flag '${matchingFlag}'
-  already used by option '${matchingOption.flags}'`);
        }
        this.options.push(option);
      }
      /**
       * Check for command name and alias conflicts with existing commands.
       * Register command if no conflicts found, or throw on conflict.
       *
       * @param {Command} command
       * @private
       */
      _registerCommand(command) {
        const knownBy = (cmd) => {
          return [cmd.name()].concat(cmd.aliases());
        };
        const alreadyUsed = knownBy(command).find(
          (name) => this._findCommand(name)
        );
        if (alreadyUsed) {
          const existingCmd = knownBy(this._findCommand(alreadyUsed)).join("|");
          const newCmd = knownBy(command).join("|");
          throw new Error(
            `cannot add command '${newCmd}' as already have command '${existingCmd}'`
          );
        }
        this.commands.push(command);
      }
      /**
       * Add an option.
       *
       * @param {Option} option
       * @return {Command} `this` command for chaining
       */
      addOption(option) {
        this._registerOption(option);
        const oname = option.name();
        const name = option.attributeName();
        if (option.negate) {
          const positiveLongFlag = option.long.replace(/^--no-/, "--");
          if (!this._findOption(positiveLongFlag)) {
            this.setOptionValueWithSource(
              name,
              option.defaultValue === void 0 ? true : option.defaultValue,
              "default"
            );
          }
        } else if (option.defaultValue !== void 0) {
          this.setOptionValueWithSource(name, option.defaultValue, "default");
        }
        const handleOptionValue = (val, invalidValueMessage, valueSource) => {
          if (val == null && option.presetArg !== void 0) {
            val = option.presetArg;
          }
          const oldValue = this.getOptionValue(name);
          if (val !== null && option.parseArg) {
            val = this._callParseArg(option, val, oldValue, invalidValueMessage);
          } else if (val !== null && option.variadic) {
            val = option._concatValue(val, oldValue);
          }
          if (val == null) {
            if (option.negate) {
              val = false;
            } else if (option.isBoolean() || option.optional) {
              val = true;
            } else {
              val = "";
            }
          }
          this.setOptionValueWithSource(name, val, valueSource);
        };
        this.on("option:" + oname, (val) => {
          const invalidValueMessage = `error: option '${option.flags}' argument '${val}' is invalid.`;
          handleOptionValue(val, invalidValueMessage, "cli");
        });
        if (option.envVar) {
          this.on("optionEnv:" + oname, (val) => {
            const invalidValueMessage = `error: option '${option.flags}' value '${val}' from env '${option.envVar}' is invalid.`;
            handleOptionValue(val, invalidValueMessage, "env");
          });
        }
        return this;
      }
      /**
       * Internal implementation shared by .option() and .requiredOption()
       *
       * @return {Command} `this` command for chaining
       * @private
       */
      _optionEx(config, flags, description, fn, defaultValue) {
        if (typeof flags === "object" && flags instanceof Option2) {
          throw new Error(
            "To add an Option object use addOption() instead of option() or requiredOption()"
          );
        }
        const option = this.createOption(flags, description);
        option.makeOptionMandatory(!!config.mandatory);
        if (typeof fn === "function") {
          option.default(defaultValue).argParser(fn);
        } else if (fn instanceof RegExp) {
          const regex = fn;
          fn = (val, def) => {
            const m = regex.exec(val);
            return m ? m[0] : def;
          };
          option.default(defaultValue).argParser(fn);
        } else {
          option.default(fn);
        }
        return this.addOption(option);
      }
      /**
       * Define option with `flags`, `description`, and optional argument parsing function or `defaultValue` or both.
       *
       * The `flags` string contains the short and/or long flags, separated by comma, a pipe or space. A required
       * option-argument is indicated by `<>` and an optional option-argument by `[]`.
       *
       * See the README for more details, and see also addOption() and requiredOption().
       *
       * @example
       * program
       *     .option('-p, --pepper', 'add pepper')
       *     .option('-p, --pizza-type <TYPE>', 'type of pizza') // required option-argument
       *     .option('-c, --cheese [CHEESE]', 'add extra cheese', 'mozzarella') // optional option-argument with default
       *     .option('-t, --tip <VALUE>', 'add tip to purchase cost', parseFloat) // custom parse function
       *
       * @param {string} flags
       * @param {string} [description]
       * @param {(Function|*)} [parseArg] - custom option processing function or default value
       * @param {*} [defaultValue]
       * @return {Command} `this` command for chaining
       */
      option(flags, description, parseArg, defaultValue) {
        return this._optionEx({}, flags, description, parseArg, defaultValue);
      }
      /**
       * Add a required option which must have a value after parsing. This usually means
       * the option must be specified on the command line. (Otherwise the same as .option().)
       *
       * The `flags` string contains the short and/or long flags, separated by comma, a pipe or space.
       *
       * @param {string} flags
       * @param {string} [description]
       * @param {(Function|*)} [parseArg] - custom option processing function or default value
       * @param {*} [defaultValue]
       * @return {Command} `this` command for chaining
       */
      requiredOption(flags, description, parseArg, defaultValue) {
        return this._optionEx(
          { mandatory: true },
          flags,
          description,
          parseArg,
          defaultValue
        );
      }
      /**
       * Alter parsing of short flags with optional values.
       *
       * @example
       * // for `.option('-f,--flag [value]'):
       * program.combineFlagAndOptionalValue(true);  // `-f80` is treated like `--flag=80`, this is the default behaviour
       * program.combineFlagAndOptionalValue(false) // `-fb` is treated like `-f -b`
       *
       * @param {boolean} [combine] - if `true` or omitted, an optional value can be specified directly after the flag.
       * @return {Command} `this` command for chaining
       */
      combineFlagAndOptionalValue(combine = true) {
        this._combineFlagAndOptionalValue = !!combine;
        return this;
      }
      /**
       * Allow unknown options on the command line.
       *
       * @param {boolean} [allowUnknown] - if `true` or omitted, no error will be thrown for unknown options.
       * @return {Command} `this` command for chaining
       */
      allowUnknownOption(allowUnknown = true) {
        this._allowUnknownOption = !!allowUnknown;
        return this;
      }
      /**
       * Allow excess command-arguments on the command line. Pass false to make excess arguments an error.
       *
       * @param {boolean} [allowExcess] - if `true` or omitted, no error will be thrown for excess arguments.
       * @return {Command} `this` command for chaining
       */
      allowExcessArguments(allowExcess = true) {
        this._allowExcessArguments = !!allowExcess;
        return this;
      }
      /**
       * Enable positional options. Positional means global options are specified before subcommands which lets
       * subcommands reuse the same option names, and also enables subcommands to turn on passThroughOptions.
       * The default behaviour is non-positional and global options may appear anywhere on the command line.
       *
       * @param {boolean} [positional]
       * @return {Command} `this` command for chaining
       */
      enablePositionalOptions(positional = true) {
        this._enablePositionalOptions = !!positional;
        return this;
      }
      /**
       * Pass through options that come after command-arguments rather than treat them as command-options,
       * so actual command-options come before command-arguments. Turning this on for a subcommand requires
       * positional options to have been enabled on the program (parent commands).
       * The default behaviour is non-positional and options may appear before or after command-arguments.
       *
       * @param {boolean} [passThrough] for unknown options.
       * @return {Command} `this` command for chaining
       */
      passThroughOptions(passThrough = true) {
        this._passThroughOptions = !!passThrough;
        this._checkForBrokenPassThrough();
        return this;
      }
      /**
       * @private
       */
      _checkForBrokenPassThrough() {
        if (this.parent && this._passThroughOptions && !this.parent._enablePositionalOptions) {
          throw new Error(
            `passThroughOptions cannot be used for '${this._name}' without turning on enablePositionalOptions for parent command(s)`
          );
        }
      }
      /**
       * Whether to store option values as properties on command object,
       * or store separately (specify false). In both cases the option values can be accessed using .opts().
       *
       * @param {boolean} [storeAsProperties=true]
       * @return {Command} `this` command for chaining
       */
      storeOptionsAsProperties(storeAsProperties = true) {
        if (this.options.length) {
          throw new Error("call .storeOptionsAsProperties() before adding options");
        }
        if (Object.keys(this._optionValues).length) {
          throw new Error(
            "call .storeOptionsAsProperties() before setting option values"
          );
        }
        this._storeOptionsAsProperties = !!storeAsProperties;
        return this;
      }
      /**
       * Retrieve option value.
       *
       * @param {string} key
       * @return {object} value
       */
      getOptionValue(key) {
        if (this._storeOptionsAsProperties) {
          return this[key];
        }
        return this._optionValues[key];
      }
      /**
       * Store option value.
       *
       * @param {string} key
       * @param {object} value
       * @return {Command} `this` command for chaining
       */
      setOptionValue(key, value) {
        return this.setOptionValueWithSource(key, value, void 0);
      }
      /**
       * Store option value and where the value came from.
       *
       * @param {string} key
       * @param {object} value
       * @param {string} source - expected values are default/config/env/cli/implied
       * @return {Command} `this` command for chaining
       */
      setOptionValueWithSource(key, value, source) {
        if (this._storeOptionsAsProperties) {
          this[key] = value;
        } else {
          this._optionValues[key] = value;
        }
        this._optionValueSources[key] = source;
        return this;
      }
      /**
       * Get source of option value.
       * Expected values are default | config | env | cli | implied
       *
       * @param {string} key
       * @return {string}
       */
      getOptionValueSource(key) {
        return this._optionValueSources[key];
      }
      /**
       * Get source of option value. See also .optsWithGlobals().
       * Expected values are default | config | env | cli | implied
       *
       * @param {string} key
       * @return {string}
       */
      getOptionValueSourceWithGlobals(key) {
        let source;
        this._getCommandAndAncestors().forEach((cmd) => {
          if (cmd.getOptionValueSource(key) !== void 0) {
            source = cmd.getOptionValueSource(key);
          }
        });
        return source;
      }
      /**
       * Get user arguments from implied or explicit arguments.
       * Side-effects: set _scriptPath if args included script. Used for default program name, and subcommand searches.
       *
       * @private
       */
      _prepareUserArgs(argv, parseOptions) {
        if (argv !== void 0 && !Array.isArray(argv)) {
          throw new Error("first parameter to parse must be array or undefined");
        }
        parseOptions = parseOptions || {};
        if (argv === void 0 && parseOptions.from === void 0) {
          if (process2.versions?.electron) {
            parseOptions.from = "electron";
          }
          const execArgv = process2.execArgv ?? [];
          if (execArgv.includes("-e") || execArgv.includes("--eval") || execArgv.includes("-p") || execArgv.includes("--print")) {
            parseOptions.from = "eval";
          }
        }
        if (argv === void 0) {
          argv = process2.argv;
        }
        this.rawArgs = argv.slice();
        let userArgs;
        switch (parseOptions.from) {
          case void 0:
          case "node":
            this._scriptPath = argv[1];
            userArgs = argv.slice(2);
            break;
          case "electron":
            if (process2.defaultApp) {
              this._scriptPath = argv[1];
              userArgs = argv.slice(2);
            } else {
              userArgs = argv.slice(1);
            }
            break;
          case "user":
            userArgs = argv.slice(0);
            break;
          case "eval":
            userArgs = argv.slice(1);
            break;
          default:
            throw new Error(
              `unexpected parse option { from: '${parseOptions.from}' }`
            );
        }
        if (!this._name && this._scriptPath)
          this.nameFromFilename(this._scriptPath);
        this._name = this._name || "program";
        return userArgs;
      }
      /**
       * Parse `argv`, setting options and invoking commands when defined.
       *
       * Use parseAsync instead of parse if any of your action handlers are async.
       *
       * Call with no parameters to parse `process.argv`. Detects Electron and special node options like `node --eval`. Easy mode!
       *
       * Or call with an array of strings to parse, and optionally where the user arguments start by specifying where the arguments are `from`:
       * - `'node'`: default, `argv[0]` is the application and `argv[1]` is the script being run, with user arguments after that
       * - `'electron'`: `argv[0]` is the application and `argv[1]` varies depending on whether the electron application is packaged
       * - `'user'`: just user arguments
       *
       * @example
       * program.parse(); // parse process.argv and auto-detect electron and special node flags
       * program.parse(process.argv); // assume argv[0] is app and argv[1] is script
       * program.parse(my-args, { from: 'user' }); // just user supplied arguments, nothing special about argv[0]
       *
       * @param {string[]} [argv] - optional, defaults to process.argv
       * @param {object} [parseOptions] - optionally specify style of options with from: node/user/electron
       * @param {string} [parseOptions.from] - where the args are from: 'node', 'user', 'electron'
       * @return {Command} `this` command for chaining
       */
      parse(argv, parseOptions) {
        const userArgs = this._prepareUserArgs(argv, parseOptions);
        this._parseCommand([], userArgs);
        return this;
      }
      /**
       * Parse `argv`, setting options and invoking commands when defined.
       *
       * Call with no parameters to parse `process.argv`. Detects Electron and special node options like `node --eval`. Easy mode!
       *
       * Or call with an array of strings to parse, and optionally where the user arguments start by specifying where the arguments are `from`:
       * - `'node'`: default, `argv[0]` is the application and `argv[1]` is the script being run, with user arguments after that
       * - `'electron'`: `argv[0]` is the application and `argv[1]` varies depending on whether the electron application is packaged
       * - `'user'`: just user arguments
       *
       * @example
       * await program.parseAsync(); // parse process.argv and auto-detect electron and special node flags
       * await program.parseAsync(process.argv); // assume argv[0] is app and argv[1] is script
       * await program.parseAsync(my-args, { from: 'user' }); // just user supplied arguments, nothing special about argv[0]
       *
       * @param {string[]} [argv]
       * @param {object} [parseOptions]
       * @param {string} parseOptions.from - where the args are from: 'node', 'user', 'electron'
       * @return {Promise}
       */
      async parseAsync(argv, parseOptions) {
        const userArgs = this._prepareUserArgs(argv, parseOptions);
        await this._parseCommand([], userArgs);
        return this;
      }
      /**
       * Execute a sub-command executable.
       *
       * @private
       */
      _executeSubCommand(subcommand, args) {
        args = args.slice();
        let launchWithNode = false;
        const sourceExt = [".js", ".ts", ".tsx", ".mjs", ".cjs"];
        function findFile(baseDir, baseName) {
          const localBin = path7.resolve(baseDir, baseName);
          if (fs.existsSync(localBin)) return localBin;
          if (sourceExt.includes(path7.extname(baseName))) return void 0;
          const foundExt = sourceExt.find(
            (ext) => fs.existsSync(`${localBin}${ext}`)
          );
          if (foundExt) return `${localBin}${foundExt}`;
          return void 0;
        }
        this._checkForMissingMandatoryOptions();
        this._checkForConflictingOptions();
        let executableFile = subcommand._executableFile || `${this._name}-${subcommand._name}`;
        let executableDir = this._executableDir || "";
        if (this._scriptPath) {
          let resolvedScriptPath;
          try {
            resolvedScriptPath = fs.realpathSync(this._scriptPath);
          } catch (err) {
            resolvedScriptPath = this._scriptPath;
          }
          executableDir = path7.resolve(
            path7.dirname(resolvedScriptPath),
            executableDir
          );
        }
        if (executableDir) {
          let localFile = findFile(executableDir, executableFile);
          if (!localFile && !subcommand._executableFile && this._scriptPath) {
            const legacyName = path7.basename(
              this._scriptPath,
              path7.extname(this._scriptPath)
            );
            if (legacyName !== this._name) {
              localFile = findFile(
                executableDir,
                `${legacyName}-${subcommand._name}`
              );
            }
          }
          executableFile = localFile || executableFile;
        }
        launchWithNode = sourceExt.includes(path7.extname(executableFile));
        let proc;
        if (process2.platform !== "win32") {
          if (launchWithNode) {
            args.unshift(executableFile);
            args = incrementNodeInspectorPort(process2.execArgv).concat(args);
            proc = childProcess.spawn(process2.argv[0], args, { stdio: "inherit" });
          } else {
            proc = childProcess.spawn(executableFile, args, { stdio: "inherit" });
          }
        } else {
          args.unshift(executableFile);
          args = incrementNodeInspectorPort(process2.execArgv).concat(args);
          proc = childProcess.spawn(process2.execPath, args, { stdio: "inherit" });
        }
        if (!proc.killed) {
          const signals = ["SIGUSR1", "SIGUSR2", "SIGTERM", "SIGINT", "SIGHUP"];
          signals.forEach((signal) => {
            process2.on(signal, () => {
              if (proc.killed === false && proc.exitCode === null) {
                proc.kill(signal);
              }
            });
          });
        }
        const exitCallback = this._exitCallback;
        proc.on("close", (code) => {
          code = code ?? 1;
          if (!exitCallback) {
            process2.exit(code);
          } else {
            exitCallback(
              new CommanderError2(
                code,
                "commander.executeSubCommandAsync",
                "(close)"
              )
            );
          }
        });
        proc.on("error", (err) => {
          if (err.code === "ENOENT") {
            const executableDirMessage = executableDir ? `searched for local subcommand relative to directory '${executableDir}'` : "no directory for search for local subcommand, use .executableDir() to supply a custom directory";
            const executableMissing = `'${executableFile}' does not exist
 - if '${subcommand._name}' is not meant to be an executable command, remove description parameter from '.command()' and use '.description()' instead
 - if the default executable name is not suitable, use the executableFile option to supply a custom name or path
 - ${executableDirMessage}`;
            throw new Error(executableMissing);
          } else if (err.code === "EACCES") {
            throw new Error(`'${executableFile}' not executable`);
          }
          if (!exitCallback) {
            process2.exit(1);
          } else {
            const wrappedError = new CommanderError2(
              1,
              "commander.executeSubCommandAsync",
              "(error)"
            );
            wrappedError.nestedError = err;
            exitCallback(wrappedError);
          }
        });
        this.runningCommand = proc;
      }
      /**
       * @private
       */
      _dispatchSubcommand(commandName, operands, unknown) {
        const subCommand = this._findCommand(commandName);
        if (!subCommand) this.help({ error: true });
        let promiseChain;
        promiseChain = this._chainOrCallSubCommandHook(
          promiseChain,
          subCommand,
          "preSubcommand"
        );
        promiseChain = this._chainOrCall(promiseChain, () => {
          if (subCommand._executableHandler) {
            this._executeSubCommand(subCommand, operands.concat(unknown));
          } else {
            return subCommand._parseCommand(operands, unknown);
          }
        });
        return promiseChain;
      }
      /**
       * Invoke help directly if possible, or dispatch if necessary.
       * e.g. help foo
       *
       * @private
       */
      _dispatchHelpCommand(subcommandName) {
        if (!subcommandName) {
          this.help();
        }
        const subCommand = this._findCommand(subcommandName);
        if (subCommand && !subCommand._executableHandler) {
          subCommand.help();
        }
        return this._dispatchSubcommand(
          subcommandName,
          [],
          [this._getHelpOption()?.long ?? this._getHelpOption()?.short ?? "--help"]
        );
      }
      /**
       * Check this.args against expected this.registeredArguments.
       *
       * @private
       */
      _checkNumberOfArguments() {
        this.registeredArguments.forEach((arg, i) => {
          if (arg.required && this.args[i] == null) {
            this.missingArgument(arg.name());
          }
        });
        if (this.registeredArguments.length > 0 && this.registeredArguments[this.registeredArguments.length - 1].variadic) {
          return;
        }
        if (this.args.length > this.registeredArguments.length) {
          this._excessArguments(this.args);
        }
      }
      /**
       * Process this.args using this.registeredArguments and save as this.processedArgs!
       *
       * @private
       */
      _processArguments() {
        const myParseArg = (argument, value, previous) => {
          let parsedValue = value;
          if (value !== null && argument.parseArg) {
            const invalidValueMessage = `error: command-argument value '${value}' is invalid for argument '${argument.name()}'.`;
            parsedValue = this._callParseArg(
              argument,
              value,
              previous,
              invalidValueMessage
            );
          }
          return parsedValue;
        };
        this._checkNumberOfArguments();
        const processedArgs = [];
        this.registeredArguments.forEach((declaredArg, index) => {
          let value = declaredArg.defaultValue;
          if (declaredArg.variadic) {
            if (index < this.args.length) {
              value = this.args.slice(index);
              if (declaredArg.parseArg) {
                value = value.reduce((processed, v) => {
                  return myParseArg(declaredArg, v, processed);
                }, declaredArg.defaultValue);
              }
            } else if (value === void 0) {
              value = [];
            }
          } else if (index < this.args.length) {
            value = this.args[index];
            if (declaredArg.parseArg) {
              value = myParseArg(declaredArg, value, declaredArg.defaultValue);
            }
          }
          processedArgs[index] = value;
        });
        this.processedArgs = processedArgs;
      }
      /**
       * Once we have a promise we chain, but call synchronously until then.
       *
       * @param {(Promise|undefined)} promise
       * @param {Function} fn
       * @return {(Promise|undefined)}
       * @private
       */
      _chainOrCall(promise, fn) {
        if (promise && promise.then && typeof promise.then === "function") {
          return promise.then(() => fn());
        }
        return fn();
      }
      /**
       *
       * @param {(Promise|undefined)} promise
       * @param {string} event
       * @return {(Promise|undefined)}
       * @private
       */
      _chainOrCallHooks(promise, event) {
        let result = promise;
        const hooks = [];
        this._getCommandAndAncestors().reverse().filter((cmd) => cmd._lifeCycleHooks[event] !== void 0).forEach((hookedCommand) => {
          hookedCommand._lifeCycleHooks[event].forEach((callback) => {
            hooks.push({ hookedCommand, callback });
          });
        });
        if (event === "postAction") {
          hooks.reverse();
        }
        hooks.forEach((hookDetail) => {
          result = this._chainOrCall(result, () => {
            return hookDetail.callback(hookDetail.hookedCommand, this);
          });
        });
        return result;
      }
      /**
       *
       * @param {(Promise|undefined)} promise
       * @param {Command} subCommand
       * @param {string} event
       * @return {(Promise|undefined)}
       * @private
       */
      _chainOrCallSubCommandHook(promise, subCommand, event) {
        let result = promise;
        if (this._lifeCycleHooks[event] !== void 0) {
          this._lifeCycleHooks[event].forEach((hook) => {
            result = this._chainOrCall(result, () => {
              return hook(this, subCommand);
            });
          });
        }
        return result;
      }
      /**
       * Process arguments in context of this command.
       * Returns action result, in case it is a promise.
       *
       * @private
       */
      _parseCommand(operands, unknown) {
        const parsed = this.parseOptions(unknown);
        this._parseOptionsEnv();
        this._parseOptionsImplied();
        operands = operands.concat(parsed.operands);
        unknown = parsed.unknown;
        this.args = operands.concat(unknown);
        if (operands && this._findCommand(operands[0])) {
          return this._dispatchSubcommand(operands[0], operands.slice(1), unknown);
        }
        if (this._getHelpCommand() && operands[0] === this._getHelpCommand().name()) {
          return this._dispatchHelpCommand(operands[1]);
        }
        if (this._defaultCommandName) {
          this._outputHelpIfRequested(unknown);
          return this._dispatchSubcommand(
            this._defaultCommandName,
            operands,
            unknown
          );
        }
        if (this.commands.length && this.args.length === 0 && !this._actionHandler && !this._defaultCommandName) {
          this.help({ error: true });
        }
        this._outputHelpIfRequested(parsed.unknown);
        this._checkForMissingMandatoryOptions();
        this._checkForConflictingOptions();
        const checkForUnknownOptions = () => {
          if (parsed.unknown.length > 0) {
            this.unknownOption(parsed.unknown[0]);
          }
        };
        const commandEvent = `command:${this.name()}`;
        if (this._actionHandler) {
          checkForUnknownOptions();
          this._processArguments();
          let promiseChain;
          promiseChain = this._chainOrCallHooks(promiseChain, "preAction");
          promiseChain = this._chainOrCall(
            promiseChain,
            () => this._actionHandler(this.processedArgs)
          );
          if (this.parent) {
            promiseChain = this._chainOrCall(promiseChain, () => {
              this.parent.emit(commandEvent, operands, unknown);
            });
          }
          promiseChain = this._chainOrCallHooks(promiseChain, "postAction");
          return promiseChain;
        }
        if (this.parent && this.parent.listenerCount(commandEvent)) {
          checkForUnknownOptions();
          this._processArguments();
          this.parent.emit(commandEvent, operands, unknown);
        } else if (operands.length) {
          if (this._findCommand("*")) {
            return this._dispatchSubcommand("*", operands, unknown);
          }
          if (this.listenerCount("command:*")) {
            this.emit("command:*", operands, unknown);
          } else if (this.commands.length) {
            this.unknownCommand();
          } else {
            checkForUnknownOptions();
            this._processArguments();
          }
        } else if (this.commands.length) {
          checkForUnknownOptions();
          this.help({ error: true });
        } else {
          checkForUnknownOptions();
          this._processArguments();
        }
      }
      /**
       * Find matching command.
       *
       * @private
       * @return {Command | undefined}
       */
      _findCommand(name) {
        if (!name) return void 0;
        return this.commands.find(
          (cmd) => cmd._name === name || cmd._aliases.includes(name)
        );
      }
      /**
       * Return an option matching `arg` if any.
       *
       * @param {string} arg
       * @return {Option}
       * @package
       */
      _findOption(arg) {
        return this.options.find((option) => option.is(arg));
      }
      /**
       * Display an error message if a mandatory option does not have a value.
       * Called after checking for help flags in leaf subcommand.
       *
       * @private
       */
      _checkForMissingMandatoryOptions() {
        this._getCommandAndAncestors().forEach((cmd) => {
          cmd.options.forEach((anOption) => {
            if (anOption.mandatory && cmd.getOptionValue(anOption.attributeName()) === void 0) {
              cmd.missingMandatoryOptionValue(anOption);
            }
          });
        });
      }
      /**
       * Display an error message if conflicting options are used together in this.
       *
       * @private
       */
      _checkForConflictingLocalOptions() {
        const definedNonDefaultOptions = this.options.filter((option) => {
          const optionKey = option.attributeName();
          if (this.getOptionValue(optionKey) === void 0) {
            return false;
          }
          return this.getOptionValueSource(optionKey) !== "default";
        });
        const optionsWithConflicting = definedNonDefaultOptions.filter(
          (option) => option.conflictsWith.length > 0
        );
        optionsWithConflicting.forEach((option) => {
          const conflictingAndDefined = definedNonDefaultOptions.find(
            (defined) => option.conflictsWith.includes(defined.attributeName())
          );
          if (conflictingAndDefined) {
            this._conflictingOption(option, conflictingAndDefined);
          }
        });
      }
      /**
       * Display an error message if conflicting options are used together.
       * Called after checking for help flags in leaf subcommand.
       *
       * @private
       */
      _checkForConflictingOptions() {
        this._getCommandAndAncestors().forEach((cmd) => {
          cmd._checkForConflictingLocalOptions();
        });
      }
      /**
       * Parse options from `argv` removing known options,
       * and return argv split into operands and unknown arguments.
       *
       * Examples:
       *
       *     argv => operands, unknown
       *     --known kkk op => [op], []
       *     op --known kkk => [op], []
       *     sub --unknown uuu op => [sub], [--unknown uuu op]
       *     sub -- --unknown uuu op => [sub --unknown uuu op], []
       *
       * @param {string[]} argv
       * @return {{operands: string[], unknown: string[]}}
       */
      parseOptions(argv) {
        const operands = [];
        const unknown = [];
        let dest = operands;
        const args = argv.slice();
        function maybeOption(arg) {
          return arg.length > 1 && arg[0] === "-";
        }
        let activeVariadicOption = null;
        while (args.length) {
          const arg = args.shift();
          if (arg === "--") {
            if (dest === unknown) dest.push(arg);
            dest.push(...args);
            break;
          }
          if (activeVariadicOption && !maybeOption(arg)) {
            this.emit(`option:${activeVariadicOption.name()}`, arg);
            continue;
          }
          activeVariadicOption = null;
          if (maybeOption(arg)) {
            const option = this._findOption(arg);
            if (option) {
              if (option.required) {
                const value = args.shift();
                if (value === void 0) this.optionMissingArgument(option);
                this.emit(`option:${option.name()}`, value);
              } else if (option.optional) {
                let value = null;
                if (args.length > 0 && !maybeOption(args[0])) {
                  value = args.shift();
                }
                this.emit(`option:${option.name()}`, value);
              } else {
                this.emit(`option:${option.name()}`);
              }
              activeVariadicOption = option.variadic ? option : null;
              continue;
            }
          }
          if (arg.length > 2 && arg[0] === "-" && arg[1] !== "-") {
            const option = this._findOption(`-${arg[1]}`);
            if (option) {
              if (option.required || option.optional && this._combineFlagAndOptionalValue) {
                this.emit(`option:${option.name()}`, arg.slice(2));
              } else {
                this.emit(`option:${option.name()}`);
                args.unshift(`-${arg.slice(2)}`);
              }
              continue;
            }
          }
          if (/^--[^=]+=/.test(arg)) {
            const index = arg.indexOf("=");
            const option = this._findOption(arg.slice(0, index));
            if (option && (option.required || option.optional)) {
              this.emit(`option:${option.name()}`, arg.slice(index + 1));
              continue;
            }
          }
          if (maybeOption(arg)) {
            dest = unknown;
          }
          if ((this._enablePositionalOptions || this._passThroughOptions) && operands.length === 0 && unknown.length === 0) {
            if (this._findCommand(arg)) {
              operands.push(arg);
              if (args.length > 0) unknown.push(...args);
              break;
            } else if (this._getHelpCommand() && arg === this._getHelpCommand().name()) {
              operands.push(arg);
              if (args.length > 0) operands.push(...args);
              break;
            } else if (this._defaultCommandName) {
              unknown.push(arg);
              if (args.length > 0) unknown.push(...args);
              break;
            }
          }
          if (this._passThroughOptions) {
            dest.push(arg);
            if (args.length > 0) dest.push(...args);
            break;
          }
          dest.push(arg);
        }
        return { operands, unknown };
      }
      /**
       * Return an object containing local option values as key-value pairs.
       *
       * @return {object}
       */
      opts() {
        if (this._storeOptionsAsProperties) {
          const result = {};
          const len = this.options.length;
          for (let i = 0; i < len; i++) {
            const key = this.options[i].attributeName();
            result[key] = key === this._versionOptionName ? this._version : this[key];
          }
          return result;
        }
        return this._optionValues;
      }
      /**
       * Return an object containing merged local and global option values as key-value pairs.
       *
       * @return {object}
       */
      optsWithGlobals() {
        return this._getCommandAndAncestors().reduce(
          (combinedOptions, cmd) => Object.assign(combinedOptions, cmd.opts()),
          {}
        );
      }
      /**
       * Display error message and exit (or call exitOverride).
       *
       * @param {string} message
       * @param {object} [errorOptions]
       * @param {string} [errorOptions.code] - an id string representing the error
       * @param {number} [errorOptions.exitCode] - used with process.exit
       */
      error(message, errorOptions) {
        this._outputConfiguration.outputError(
          `${message}
`,
          this._outputConfiguration.writeErr
        );
        if (typeof this._showHelpAfterError === "string") {
          this._outputConfiguration.writeErr(`${this._showHelpAfterError}
`);
        } else if (this._showHelpAfterError) {
          this._outputConfiguration.writeErr("\n");
          this.outputHelp({ error: true });
        }
        const config = errorOptions || {};
        const exitCode = config.exitCode || 1;
        const code = config.code || "commander.error";
        this._exit(exitCode, code, message);
      }
      /**
       * Apply any option related environment variables, if option does
       * not have a value from cli or client code.
       *
       * @private
       */
      _parseOptionsEnv() {
        this.options.forEach((option) => {
          if (option.envVar && option.envVar in process2.env) {
            const optionKey = option.attributeName();
            if (this.getOptionValue(optionKey) === void 0 || ["default", "config", "env"].includes(
              this.getOptionValueSource(optionKey)
            )) {
              if (option.required || option.optional) {
                this.emit(`optionEnv:${option.name()}`, process2.env[option.envVar]);
              } else {
                this.emit(`optionEnv:${option.name()}`);
              }
            }
          }
        });
      }
      /**
       * Apply any implied option values, if option is undefined or default value.
       *
       * @private
       */
      _parseOptionsImplied() {
        const dualHelper = new DualOptions(this.options);
        const hasCustomOptionValue = (optionKey) => {
          return this.getOptionValue(optionKey) !== void 0 && !["default", "implied"].includes(this.getOptionValueSource(optionKey));
        };
        this.options.filter(
          (option) => option.implied !== void 0 && hasCustomOptionValue(option.attributeName()) && dualHelper.valueFromOption(
            this.getOptionValue(option.attributeName()),
            option
          )
        ).forEach((option) => {
          Object.keys(option.implied).filter((impliedKey) => !hasCustomOptionValue(impliedKey)).forEach((impliedKey) => {
            this.setOptionValueWithSource(
              impliedKey,
              option.implied[impliedKey],
              "implied"
            );
          });
        });
      }
      /**
       * Argument `name` is missing.
       *
       * @param {string} name
       * @private
       */
      missingArgument(name) {
        const message = `error: missing required argument '${name}'`;
        this.error(message, { code: "commander.missingArgument" });
      }
      /**
       * `Option` is missing an argument.
       *
       * @param {Option} option
       * @private
       */
      optionMissingArgument(option) {
        const message = `error: option '${option.flags}' argument missing`;
        this.error(message, { code: "commander.optionMissingArgument" });
      }
      /**
       * `Option` does not have a value, and is a mandatory option.
       *
       * @param {Option} option
       * @private
       */
      missingMandatoryOptionValue(option) {
        const message = `error: required option '${option.flags}' not specified`;
        this.error(message, { code: "commander.missingMandatoryOptionValue" });
      }
      /**
       * `Option` conflicts with another option.
       *
       * @param {Option} option
       * @param {Option} conflictingOption
       * @private
       */
      _conflictingOption(option, conflictingOption) {
        const findBestOptionFromValue = (option2) => {
          const optionKey = option2.attributeName();
          const optionValue = this.getOptionValue(optionKey);
          const negativeOption = this.options.find(
            (target) => target.negate && optionKey === target.attributeName()
          );
          const positiveOption = this.options.find(
            (target) => !target.negate && optionKey === target.attributeName()
          );
          if (negativeOption && (negativeOption.presetArg === void 0 && optionValue === false || negativeOption.presetArg !== void 0 && optionValue === negativeOption.presetArg)) {
            return negativeOption;
          }
          return positiveOption || option2;
        };
        const getErrorMessage = (option2) => {
          const bestOption = findBestOptionFromValue(option2);
          const optionKey = bestOption.attributeName();
          const source = this.getOptionValueSource(optionKey);
          if (source === "env") {
            return `environment variable '${bestOption.envVar}'`;
          }
          return `option '${bestOption.flags}'`;
        };
        const message = `error: ${getErrorMessage(option)} cannot be used with ${getErrorMessage(conflictingOption)}`;
        this.error(message, { code: "commander.conflictingOption" });
      }
      /**
       * Unknown option `flag`.
       *
       * @param {string} flag
       * @private
       */
      unknownOption(flag) {
        if (this._allowUnknownOption) return;
        let suggestion = "";
        if (flag.startsWith("--") && this._showSuggestionAfterError) {
          let candidateFlags = [];
          let command = this;
          do {
            const moreFlags = command.createHelp().visibleOptions(command).filter((option) => option.long).map((option) => option.long);
            candidateFlags = candidateFlags.concat(moreFlags);
            command = command.parent;
          } while (command && !command._enablePositionalOptions);
          suggestion = suggestSimilar(flag, candidateFlags);
        }
        const message = `error: unknown option '${flag}'${suggestion}`;
        this.error(message, { code: "commander.unknownOption" });
      }
      /**
       * Excess arguments, more than expected.
       *
       * @param {string[]} receivedArgs
       * @private
       */
      _excessArguments(receivedArgs) {
        if (this._allowExcessArguments) return;
        const expected = this.registeredArguments.length;
        const s = expected === 1 ? "" : "s";
        const forSubcommand = this.parent ? ` for '${this.name()}'` : "";
        const message = `error: too many arguments${forSubcommand}. Expected ${expected} argument${s} but got ${receivedArgs.length}.`;
        this.error(message, { code: "commander.excessArguments" });
      }
      /**
       * Unknown command.
       *
       * @private
       */
      unknownCommand() {
        const unknownName = this.args[0];
        let suggestion = "";
        if (this._showSuggestionAfterError) {
          const candidateNames = [];
          this.createHelp().visibleCommands(this).forEach((command) => {
            candidateNames.push(command.name());
            if (command.alias()) candidateNames.push(command.alias());
          });
          suggestion = suggestSimilar(unknownName, candidateNames);
        }
        const message = `error: unknown command '${unknownName}'${suggestion}`;
        this.error(message, { code: "commander.unknownCommand" });
      }
      /**
       * Get or set the program version.
       *
       * This method auto-registers the "-V, --version" option which will print the version number.
       *
       * You can optionally supply the flags and description to override the defaults.
       *
       * @param {string} [str]
       * @param {string} [flags]
       * @param {string} [description]
       * @return {(this | string | undefined)} `this` command for chaining, or version string if no arguments
       */
      version(str, flags, description) {
        if (str === void 0) return this._version;
        this._version = str;
        flags = flags || "-V, --version";
        description = description || "output the version number";
        const versionOption = this.createOption(flags, description);
        this._versionOptionName = versionOption.attributeName();
        this._registerOption(versionOption);
        this.on("option:" + versionOption.name(), () => {
          this._outputConfiguration.writeOut(`${str}
`);
          this._exit(0, "commander.version", str);
        });
        return this;
      }
      /**
       * Set the description.
       *
       * @param {string} [str]
       * @param {object} [argsDescription]
       * @return {(string|Command)}
       */
      description(str, argsDescription) {
        if (str === void 0 && argsDescription === void 0)
          return this._description;
        this._description = str;
        if (argsDescription) {
          this._argsDescription = argsDescription;
        }
        return this;
      }
      /**
       * Set the summary. Used when listed as subcommand of parent.
       *
       * @param {string} [str]
       * @return {(string|Command)}
       */
      summary(str) {
        if (str === void 0) return this._summary;
        this._summary = str;
        return this;
      }
      /**
       * Set an alias for the command.
       *
       * You may call more than once to add multiple aliases. Only the first alias is shown in the auto-generated help.
       *
       * @param {string} [alias]
       * @return {(string|Command)}
       */
      alias(alias) {
        if (alias === void 0) return this._aliases[0];
        let command = this;
        if (this.commands.length !== 0 && this.commands[this.commands.length - 1]._executableHandler) {
          command = this.commands[this.commands.length - 1];
        }
        if (alias === command._name)
          throw new Error("Command alias can't be the same as its name");
        const matchingCommand = this.parent?._findCommand(alias);
        if (matchingCommand) {
          const existingCmd = [matchingCommand.name()].concat(matchingCommand.aliases()).join("|");
          throw new Error(
            `cannot add alias '${alias}' to command '${this.name()}' as already have command '${existingCmd}'`
          );
        }
        command._aliases.push(alias);
        return this;
      }
      /**
       * Set aliases for the command.
       *
       * Only the first alias is shown in the auto-generated help.
       *
       * @param {string[]} [aliases]
       * @return {(string[]|Command)}
       */
      aliases(aliases) {
        if (aliases === void 0) return this._aliases;
        aliases.forEach((alias) => this.alias(alias));
        return this;
      }
      /**
       * Set / get the command usage `str`.
       *
       * @param {string} [str]
       * @return {(string|Command)}
       */
      usage(str) {
        if (str === void 0) {
          if (this._usage) return this._usage;
          const args = this.registeredArguments.map((arg) => {
            return humanReadableArgName(arg);
          });
          return [].concat(
            this.options.length || this._helpOption !== null ? "[options]" : [],
            this.commands.length ? "[command]" : [],
            this.registeredArguments.length ? args : []
          ).join(" ");
        }
        this._usage = str;
        return this;
      }
      /**
       * Get or set the name of the command.
       *
       * @param {string} [str]
       * @return {(string|Command)}
       */
      name(str) {
        if (str === void 0) return this._name;
        this._name = str;
        return this;
      }
      /**
       * Set the name of the command from script filename, such as process.argv[1],
       * or require.main.filename, or __filename.
       *
       * (Used internally and public although not documented in README.)
       *
       * @example
       * program.nameFromFilename(require.main.filename);
       *
       * @param {string} filename
       * @return {Command}
       */
      nameFromFilename(filename) {
        this._name = path7.basename(filename, path7.extname(filename));
        return this;
      }
      /**
       * Get or set the directory for searching for executable subcommands of this command.
       *
       * @example
       * program.executableDir(__dirname);
       * // or
       * program.executableDir('subcommands');
       *
       * @param {string} [path]
       * @return {(string|null|Command)}
       */
      executableDir(path8) {
        if (path8 === void 0) return this._executableDir;
        this._executableDir = path8;
        return this;
      }
      /**
       * Return program help documentation.
       *
       * @param {{ error: boolean }} [contextOptions] - pass {error:true} to wrap for stderr instead of stdout
       * @return {string}
       */
      helpInformation(contextOptions) {
        const helper = this.createHelp();
        if (helper.helpWidth === void 0) {
          helper.helpWidth = contextOptions && contextOptions.error ? this._outputConfiguration.getErrHelpWidth() : this._outputConfiguration.getOutHelpWidth();
        }
        return helper.formatHelp(this, helper);
      }
      /**
       * @private
       */
      _getHelpContext(contextOptions) {
        contextOptions = contextOptions || {};
        const context = { error: !!contextOptions.error };
        let write;
        if (context.error) {
          write = (arg) => this._outputConfiguration.writeErr(arg);
        } else {
          write = (arg) => this._outputConfiguration.writeOut(arg);
        }
        context.write = contextOptions.write || write;
        context.command = this;
        return context;
      }
      /**
       * Output help information for this command.
       *
       * Outputs built-in help, and custom text added using `.addHelpText()`.
       *
       * @param {{ error: boolean } | Function} [contextOptions] - pass {error:true} to write to stderr instead of stdout
       */
      outputHelp(contextOptions) {
        let deprecatedCallback;
        if (typeof contextOptions === "function") {
          deprecatedCallback = contextOptions;
          contextOptions = void 0;
        }
        const context = this._getHelpContext(contextOptions);
        this._getCommandAndAncestors().reverse().forEach((command) => command.emit("beforeAllHelp", context));
        this.emit("beforeHelp", context);
        let helpInformation = this.helpInformation(context);
        if (deprecatedCallback) {
          helpInformation = deprecatedCallback(helpInformation);
          if (typeof helpInformation !== "string" && !Buffer.isBuffer(helpInformation)) {
            throw new Error("outputHelp callback must return a string or a Buffer");
          }
        }
        context.write(helpInformation);
        if (this._getHelpOption()?.long) {
          this.emit(this._getHelpOption().long);
        }
        this.emit("afterHelp", context);
        this._getCommandAndAncestors().forEach(
          (command) => command.emit("afterAllHelp", context)
        );
      }
      /**
       * You can pass in flags and a description to customise the built-in help option.
       * Pass in false to disable the built-in help option.
       *
       * @example
       * program.helpOption('-?, --help' 'show help'); // customise
       * program.helpOption(false); // disable
       *
       * @param {(string | boolean)} flags
       * @param {string} [description]
       * @return {Command} `this` command for chaining
       */
      helpOption(flags, description) {
        if (typeof flags === "boolean") {
          if (flags) {
            this._helpOption = this._helpOption ?? void 0;
          } else {
            this._helpOption = null;
          }
          return this;
        }
        flags = flags ?? "-h, --help";
        description = description ?? "display help for command";
        this._helpOption = this.createOption(flags, description);
        return this;
      }
      /**
       * Lazy create help option.
       * Returns null if has been disabled with .helpOption(false).
       *
       * @returns {(Option | null)} the help option
       * @package
       */
      _getHelpOption() {
        if (this._helpOption === void 0) {
          this.helpOption(void 0, void 0);
        }
        return this._helpOption;
      }
      /**
       * Supply your own option to use for the built-in help option.
       * This is an alternative to using helpOption() to customise the flags and description etc.
       *
       * @param {Option} option
       * @return {Command} `this` command for chaining
       */
      addHelpOption(option) {
        this._helpOption = option;
        return this;
      }
      /**
       * Output help information and exit.
       *
       * Outputs built-in help, and custom text added using `.addHelpText()`.
       *
       * @param {{ error: boolean }} [contextOptions] - pass {error:true} to write to stderr instead of stdout
       */
      help(contextOptions) {
        this.outputHelp(contextOptions);
        let exitCode = process2.exitCode || 0;
        if (exitCode === 0 && contextOptions && typeof contextOptions !== "function" && contextOptions.error) {
          exitCode = 1;
        }
        this._exit(exitCode, "commander.help", "(outputHelp)");
      }
      /**
       * Add additional text to be displayed with the built-in help.
       *
       * Position is 'before' or 'after' to affect just this command,
       * and 'beforeAll' or 'afterAll' to affect this command and all its subcommands.
       *
       * @param {string} position - before or after built-in help
       * @param {(string | Function)} text - string to add, or a function returning a string
       * @return {Command} `this` command for chaining
       */
      addHelpText(position, text5) {
        const allowedValues = ["beforeAll", "before", "after", "afterAll"];
        if (!allowedValues.includes(position)) {
          throw new Error(`Unexpected value for position to addHelpText.
Expecting one of '${allowedValues.join("', '")}'`);
        }
        const helpEvent = `${position}Help`;
        this.on(helpEvent, (context) => {
          let helpStr;
          if (typeof text5 === "function") {
            helpStr = text5({ error: context.error, command: context.command });
          } else {
            helpStr = text5;
          }
          if (helpStr) {
            context.write(`${helpStr}
`);
          }
        });
        return this;
      }
      /**
       * Output help information if help flags specified
       *
       * @param {Array} args - array of options to search for help flags
       * @private
       */
      _outputHelpIfRequested(args) {
        const helpOption = this._getHelpOption();
        const helpRequested = helpOption && args.find((arg) => helpOption.is(arg));
        if (helpRequested) {
          this.outputHelp();
          this._exit(0, "commander.helpDisplayed", "(outputHelp)");
        }
      }
    };
    function incrementNodeInspectorPort(args) {
      return args.map((arg) => {
        if (!arg.startsWith("--inspect")) {
          return arg;
        }
        let debugOption;
        let debugHost = "127.0.0.1";
        let debugPort = "9229";
        let match;
        if ((match = arg.match(/^(--inspect(-brk)?)$/)) !== null) {
          debugOption = match[1];
        } else if ((match = arg.match(/^(--inspect(-brk|-port)?)=([^:]+)$/)) !== null) {
          debugOption = match[1];
          if (/^\d+$/.test(match[3])) {
            debugPort = match[3];
          } else {
            debugHost = match[3];
          }
        } else if ((match = arg.match(/^(--inspect(-brk|-port)?)=([^:]+):(\d+)$/)) !== null) {
          debugOption = match[1];
          debugHost = match[3];
          debugPort = match[4];
        }
        if (debugOption && debugPort !== "0") {
          return `${debugOption}=${debugHost}:${parseInt(debugPort) + 1}`;
        }
        return arg;
      });
    }
    exports.Command = Command2;
  }
});

// node_modules/commander/index.js
var require_commander = __commonJS({
  "node_modules/commander/index.js"(exports) {
    var { Argument: Argument2 } = require_argument();
    var { Command: Command2 } = require_command();
    var { CommanderError: CommanderError2, InvalidArgumentError: InvalidArgumentError2 } = require_error();
    var { Help: Help2 } = require_help();
    var { Option: Option2 } = require_option();
    exports.program = new Command2();
    exports.createCommand = (name) => new Command2(name);
    exports.createOption = (flags, description) => new Option2(flags, description);
    exports.createArgument = (name, description) => new Argument2(name, description);
    exports.Command = Command2;
    exports.Option = Option2;
    exports.Argument = Argument2;
    exports.Help = Help2;
    exports.CommanderError = CommanderError2;
    exports.InvalidArgumentError = InvalidArgumentError2;
    exports.InvalidOptionArgumentError = InvalidArgumentError2;
  }
});

// node_modules/ajv/dist/compile/codegen/code.js
var require_code = __commonJS({
  "node_modules/ajv/dist/compile/codegen/code.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.regexpCode = exports.getEsmExportName = exports.getProperty = exports.safeStringify = exports.stringify = exports.strConcat = exports.addCodeArg = exports.str = exports._ = exports.nil = exports._Code = exports.Name = exports.IDENTIFIER = exports._CodeOrName = void 0;
    var _CodeOrName = class {
    };
    exports._CodeOrName = _CodeOrName;
    exports.IDENTIFIER = /^[a-z$_][a-z$_0-9]*$/i;
    var Name = class extends _CodeOrName {
      constructor(s) {
        super();
        if (!exports.IDENTIFIER.test(s))
          throw new Error("CodeGen: name must be a valid identifier");
        this.str = s;
      }
      toString() {
        return this.str;
      }
      emptyStr() {
        return false;
      }
      get names() {
        return { [this.str]: 1 };
      }
    };
    exports.Name = Name;
    var _Code = class extends _CodeOrName {
      constructor(code) {
        super();
        this._items = typeof code === "string" ? [code] : code;
      }
      toString() {
        return this.str;
      }
      emptyStr() {
        if (this._items.length > 1)
          return false;
        const item = this._items[0];
        return item === "" || item === '""';
      }
      get str() {
        var _a;
        return (_a = this._str) !== null && _a !== void 0 ? _a : this._str = this._items.reduce((s, c) => `${s}${c}`, "");
      }
      get names() {
        var _a;
        return (_a = this._names) !== null && _a !== void 0 ? _a : this._names = this._items.reduce((names2, c) => {
          if (c instanceof Name)
            names2[c.str] = (names2[c.str] || 0) + 1;
          return names2;
        }, {});
      }
    };
    exports._Code = _Code;
    exports.nil = new _Code("");
    function _(strs, ...args) {
      const code = [strs[0]];
      let i = 0;
      while (i < args.length) {
        addCodeArg(code, args[i]);
        code.push(strs[++i]);
      }
      return new _Code(code);
    }
    exports._ = _;
    var plus = new _Code("+");
    function str(strs, ...args) {
      const expr = [safeStringify(strs[0])];
      let i = 0;
      while (i < args.length) {
        expr.push(plus);
        addCodeArg(expr, args[i]);
        expr.push(plus, safeStringify(strs[++i]));
      }
      optimize(expr);
      return new _Code(expr);
    }
    exports.str = str;
    function addCodeArg(code, arg) {
      if (arg instanceof _Code)
        code.push(...arg._items);
      else if (arg instanceof Name)
        code.push(arg);
      else
        code.push(interpolate(arg));
    }
    exports.addCodeArg = addCodeArg;
    function optimize(expr) {
      let i = 1;
      while (i < expr.length - 1) {
        if (expr[i] === plus) {
          const res = mergeExprItems(expr[i - 1], expr[i + 1]);
          if (res !== void 0) {
            expr.splice(i - 1, 3, res);
            continue;
          }
          expr[i++] = "+";
        }
        i++;
      }
    }
    function mergeExprItems(a, b) {
      if (b === '""')
        return a;
      if (a === '""')
        return b;
      if (typeof a == "string") {
        if (b instanceof Name || a[a.length - 1] !== '"')
          return;
        if (typeof b != "string")
          return `${a.slice(0, -1)}${b}"`;
        if (b[0] === '"')
          return a.slice(0, -1) + b.slice(1);
        return;
      }
      if (typeof b == "string" && b[0] === '"' && !(a instanceof Name))
        return `"${a}${b.slice(1)}`;
      return;
    }
    function strConcat(c1, c2) {
      return c2.emptyStr() ? c1 : c1.emptyStr() ? c2 : str`${c1}${c2}`;
    }
    exports.strConcat = strConcat;
    function interpolate(x) {
      return typeof x == "number" || typeof x == "boolean" || x === null ? x : safeStringify(Array.isArray(x) ? x.join(",") : x);
    }
    function stringify(x) {
      return new _Code(safeStringify(x));
    }
    exports.stringify = stringify;
    function safeStringify(x) {
      return JSON.stringify(x).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
    }
    exports.safeStringify = safeStringify;
    function getProperty(key) {
      return typeof key == "string" && exports.IDENTIFIER.test(key) ? new _Code(`.${key}`) : _`[${key}]`;
    }
    exports.getProperty = getProperty;
    function getEsmExportName(key) {
      if (typeof key == "string" && exports.IDENTIFIER.test(key)) {
        return new _Code(`${key}`);
      }
      throw new Error(`CodeGen: invalid export name: ${key}, use explicit $id name mapping`);
    }
    exports.getEsmExportName = getEsmExportName;
    function regexpCode(rx) {
      return new _Code(rx.toString());
    }
    exports.regexpCode = regexpCode;
  }
});

// node_modules/ajv/dist/compile/codegen/scope.js
var require_scope = __commonJS({
  "node_modules/ajv/dist/compile/codegen/scope.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ValueScope = exports.ValueScopeName = exports.Scope = exports.varKinds = exports.UsedValueState = void 0;
    var code_1 = require_code();
    var ValueError = class extends Error {
      constructor(name) {
        super(`CodeGen: "code" for ${name} not defined`);
        this.value = name.value;
      }
    };
    var UsedValueState;
    (function(UsedValueState2) {
      UsedValueState2[UsedValueState2["Started"] = 0] = "Started";
      UsedValueState2[UsedValueState2["Completed"] = 1] = "Completed";
    })(UsedValueState || (exports.UsedValueState = UsedValueState = {}));
    exports.varKinds = {
      const: new code_1.Name("const"),
      let: new code_1.Name("let"),
      var: new code_1.Name("var")
    };
    var Scope = class {
      constructor({ prefixes, parent } = {}) {
        this._names = {};
        this._prefixes = prefixes;
        this._parent = parent;
      }
      toName(nameOrPrefix) {
        return nameOrPrefix instanceof code_1.Name ? nameOrPrefix : this.name(nameOrPrefix);
      }
      name(prefix) {
        return new code_1.Name(this._newName(prefix));
      }
      _newName(prefix) {
        const ng = this._names[prefix] || this._nameGroup(prefix);
        return `${prefix}${ng.index++}`;
      }
      _nameGroup(prefix) {
        var _a, _b;
        if (((_b = (_a = this._parent) === null || _a === void 0 ? void 0 : _a._prefixes) === null || _b === void 0 ? void 0 : _b.has(prefix)) || this._prefixes && !this._prefixes.has(prefix)) {
          throw new Error(`CodeGen: prefix "${prefix}" is not allowed in this scope`);
        }
        return this._names[prefix] = { prefix, index: 0 };
      }
    };
    exports.Scope = Scope;
    var ValueScopeName = class extends code_1.Name {
      constructor(prefix, nameStr) {
        super(nameStr);
        this.prefix = prefix;
      }
      setValue(value, { property, itemIndex }) {
        this.value = value;
        this.scopePath = (0, code_1._)`.${new code_1.Name(property)}[${itemIndex}]`;
      }
    };
    exports.ValueScopeName = ValueScopeName;
    var line = (0, code_1._)`\n`;
    var ValueScope = class extends Scope {
      constructor(opts) {
        super(opts);
        this._values = {};
        this._scope = opts.scope;
        this.opts = { ...opts, _n: opts.lines ? line : code_1.nil };
      }
      get() {
        return this._scope;
      }
      name(prefix) {
        return new ValueScopeName(prefix, this._newName(prefix));
      }
      value(nameOrPrefix, value) {
        var _a;
        if (value.ref === void 0)
          throw new Error("CodeGen: ref must be passed in value");
        const name = this.toName(nameOrPrefix);
        const { prefix } = name;
        const valueKey = (_a = value.key) !== null && _a !== void 0 ? _a : value.ref;
        let vs = this._values[prefix];
        if (vs) {
          const _name = vs.get(valueKey);
          if (_name)
            return _name;
        } else {
          vs = this._values[prefix] = /* @__PURE__ */ new Map();
        }
        vs.set(valueKey, name);
        const s = this._scope[prefix] || (this._scope[prefix] = []);
        const itemIndex = s.length;
        s[itemIndex] = value.ref;
        name.setValue(value, { property: prefix, itemIndex });
        return name;
      }
      getValue(prefix, keyOrRef) {
        const vs = this._values[prefix];
        if (!vs)
          return;
        return vs.get(keyOrRef);
      }
      scopeRefs(scopeName, values = this._values) {
        return this._reduceValues(values, (name) => {
          if (name.scopePath === void 0)
            throw new Error(`CodeGen: name "${name}" has no value`);
          return (0, code_1._)`${scopeName}${name.scopePath}`;
        });
      }
      scopeCode(values = this._values, usedValues, getCode) {
        return this._reduceValues(values, (name) => {
          if (name.value === void 0)
            throw new Error(`CodeGen: name "${name}" has no value`);
          return name.value.code;
        }, usedValues, getCode);
      }
      _reduceValues(values, valueCode, usedValues = {}, getCode) {
        let code = code_1.nil;
        for (const prefix in values) {
          const vs = values[prefix];
          if (!vs)
            continue;
          const nameSet = usedValues[prefix] = usedValues[prefix] || /* @__PURE__ */ new Map();
          vs.forEach((name) => {
            if (nameSet.has(name))
              return;
            nameSet.set(name, UsedValueState.Started);
            let c = valueCode(name);
            if (c) {
              const def = this.opts.es5 ? exports.varKinds.var : exports.varKinds.const;
              code = (0, code_1._)`${code}${def} ${name} = ${c};${this.opts._n}`;
            } else if (c = getCode === null || getCode === void 0 ? void 0 : getCode(name)) {
              code = (0, code_1._)`${code}${c}${this.opts._n}`;
            } else {
              throw new ValueError(name);
            }
            nameSet.set(name, UsedValueState.Completed);
          });
        }
        return code;
      }
    };
    exports.ValueScope = ValueScope;
  }
});

// node_modules/ajv/dist/compile/codegen/index.js
var require_codegen = __commonJS({
  "node_modules/ajv/dist/compile/codegen/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.or = exports.and = exports.not = exports.CodeGen = exports.operators = exports.varKinds = exports.ValueScopeName = exports.ValueScope = exports.Scope = exports.Name = exports.regexpCode = exports.stringify = exports.getProperty = exports.nil = exports.strConcat = exports.str = exports._ = void 0;
    var code_1 = require_code();
    var scope_1 = require_scope();
    var code_2 = require_code();
    Object.defineProperty(exports, "_", { enumerable: true, get: function() {
      return code_2._;
    } });
    Object.defineProperty(exports, "str", { enumerable: true, get: function() {
      return code_2.str;
    } });
    Object.defineProperty(exports, "strConcat", { enumerable: true, get: function() {
      return code_2.strConcat;
    } });
    Object.defineProperty(exports, "nil", { enumerable: true, get: function() {
      return code_2.nil;
    } });
    Object.defineProperty(exports, "getProperty", { enumerable: true, get: function() {
      return code_2.getProperty;
    } });
    Object.defineProperty(exports, "stringify", { enumerable: true, get: function() {
      return code_2.stringify;
    } });
    Object.defineProperty(exports, "regexpCode", { enumerable: true, get: function() {
      return code_2.regexpCode;
    } });
    Object.defineProperty(exports, "Name", { enumerable: true, get: function() {
      return code_2.Name;
    } });
    var scope_2 = require_scope();
    Object.defineProperty(exports, "Scope", { enumerable: true, get: function() {
      return scope_2.Scope;
    } });
    Object.defineProperty(exports, "ValueScope", { enumerable: true, get: function() {
      return scope_2.ValueScope;
    } });
    Object.defineProperty(exports, "ValueScopeName", { enumerable: true, get: function() {
      return scope_2.ValueScopeName;
    } });
    Object.defineProperty(exports, "varKinds", { enumerable: true, get: function() {
      return scope_2.varKinds;
    } });
    exports.operators = {
      GT: new code_1._Code(">"),
      GTE: new code_1._Code(">="),
      LT: new code_1._Code("<"),
      LTE: new code_1._Code("<="),
      EQ: new code_1._Code("==="),
      NEQ: new code_1._Code("!=="),
      NOT: new code_1._Code("!"),
      OR: new code_1._Code("||"),
      AND: new code_1._Code("&&"),
      ADD: new code_1._Code("+")
    };
    var Node = class {
      optimizeNodes() {
        return this;
      }
      optimizeNames(_names, _constants) {
        return this;
      }
    };
    var Def = class extends Node {
      constructor(varKind, name, rhs) {
        super();
        this.varKind = varKind;
        this.name = name;
        this.rhs = rhs;
      }
      render({ es5, _n }) {
        const varKind = es5 ? scope_1.varKinds.var : this.varKind;
        const rhs = this.rhs === void 0 ? "" : ` = ${this.rhs}`;
        return `${varKind} ${this.name}${rhs};` + _n;
      }
      optimizeNames(names2, constants) {
        if (!names2[this.name.str])
          return;
        if (this.rhs)
          this.rhs = optimizeExpr(this.rhs, names2, constants);
        return this;
      }
      get names() {
        return this.rhs instanceof code_1._CodeOrName ? this.rhs.names : {};
      }
    };
    var Assign = class extends Node {
      constructor(lhs, rhs, sideEffects) {
        super();
        this.lhs = lhs;
        this.rhs = rhs;
        this.sideEffects = sideEffects;
      }
      render({ _n }) {
        return `${this.lhs} = ${this.rhs};` + _n;
      }
      optimizeNames(names2, constants) {
        if (this.lhs instanceof code_1.Name && !names2[this.lhs.str] && !this.sideEffects)
          return;
        this.rhs = optimizeExpr(this.rhs, names2, constants);
        return this;
      }
      get names() {
        const names2 = this.lhs instanceof code_1.Name ? {} : { ...this.lhs.names };
        return addExprNames(names2, this.rhs);
      }
    };
    var AssignOp = class extends Assign {
      constructor(lhs, op, rhs, sideEffects) {
        super(lhs, rhs, sideEffects);
        this.op = op;
      }
      render({ _n }) {
        return `${this.lhs} ${this.op}= ${this.rhs};` + _n;
      }
    };
    var Label = class extends Node {
      constructor(label) {
        super();
        this.label = label;
        this.names = {};
      }
      render({ _n }) {
        return `${this.label}:` + _n;
      }
    };
    var Break = class extends Node {
      constructor(label) {
        super();
        this.label = label;
        this.names = {};
      }
      render({ _n }) {
        const label = this.label ? ` ${this.label}` : "";
        return `break${label};` + _n;
      }
    };
    var Throw = class extends Node {
      constructor(error) {
        super();
        this.error = error;
      }
      render({ _n }) {
        return `throw ${this.error};` + _n;
      }
      get names() {
        return this.error.names;
      }
    };
    var AnyCode = class extends Node {
      constructor(code) {
        super();
        this.code = code;
      }
      render({ _n }) {
        return `${this.code};` + _n;
      }
      optimizeNodes() {
        return `${this.code}` ? this : void 0;
      }
      optimizeNames(names2, constants) {
        this.code = optimizeExpr(this.code, names2, constants);
        return this;
      }
      get names() {
        return this.code instanceof code_1._CodeOrName ? this.code.names : {};
      }
    };
    var ParentNode = class extends Node {
      constructor(nodes = []) {
        super();
        this.nodes = nodes;
      }
      render(opts) {
        return this.nodes.reduce((code, n) => code + n.render(opts), "");
      }
      optimizeNodes() {
        const { nodes } = this;
        let i = nodes.length;
        while (i--) {
          const n = nodes[i].optimizeNodes();
          if (Array.isArray(n))
            nodes.splice(i, 1, ...n);
          else if (n)
            nodes[i] = n;
          else
            nodes.splice(i, 1);
        }
        return nodes.length > 0 ? this : void 0;
      }
      optimizeNames(names2, constants) {
        const { nodes } = this;
        let i = nodes.length;
        while (i--) {
          const n = nodes[i];
          if (n.optimizeNames(names2, constants))
            continue;
          subtractNames(names2, n.names);
          nodes.splice(i, 1);
        }
        return nodes.length > 0 ? this : void 0;
      }
      get names() {
        return this.nodes.reduce((names2, n) => addNames(names2, n.names), {});
      }
    };
    var BlockNode = class extends ParentNode {
      render(opts) {
        return "{" + opts._n + super.render(opts) + "}" + opts._n;
      }
    };
    var Root = class extends ParentNode {
    };
    var Else = class extends BlockNode {
    };
    Else.kind = "else";
    var If = class _If extends BlockNode {
      constructor(condition, nodes) {
        super(nodes);
        this.condition = condition;
      }
      render(opts) {
        let code = `if(${this.condition})` + super.render(opts);
        if (this.else)
          code += "else " + this.else.render(opts);
        return code;
      }
      optimizeNodes() {
        super.optimizeNodes();
        const cond = this.condition;
        if (cond === true)
          return this.nodes;
        let e = this.else;
        if (e) {
          const ns = e.optimizeNodes();
          e = this.else = Array.isArray(ns) ? new Else(ns) : ns;
        }
        if (e) {
          if (cond === false)
            return e instanceof _If ? e : e.nodes;
          if (this.nodes.length)
            return this;
          return new _If(not(cond), e instanceof _If ? [e] : e.nodes);
        }
        if (cond === false || !this.nodes.length)
          return void 0;
        return this;
      }
      optimizeNames(names2, constants) {
        var _a;
        this.else = (_a = this.else) === null || _a === void 0 ? void 0 : _a.optimizeNames(names2, constants);
        if (!(super.optimizeNames(names2, constants) || this.else))
          return;
        this.condition = optimizeExpr(this.condition, names2, constants);
        return this;
      }
      get names() {
        const names2 = super.names;
        addExprNames(names2, this.condition);
        if (this.else)
          addNames(names2, this.else.names);
        return names2;
      }
    };
    If.kind = "if";
    var For = class extends BlockNode {
    };
    For.kind = "for";
    var ForLoop = class extends For {
      constructor(iteration) {
        super();
        this.iteration = iteration;
      }
      render(opts) {
        return `for(${this.iteration})` + super.render(opts);
      }
      optimizeNames(names2, constants) {
        if (!super.optimizeNames(names2, constants))
          return;
        this.iteration = optimizeExpr(this.iteration, names2, constants);
        return this;
      }
      get names() {
        return addNames(super.names, this.iteration.names);
      }
    };
    var ForRange = class extends For {
      constructor(varKind, name, from, to) {
        super();
        this.varKind = varKind;
        this.name = name;
        this.from = from;
        this.to = to;
      }
      render(opts) {
        const varKind = opts.es5 ? scope_1.varKinds.var : this.varKind;
        const { name, from, to } = this;
        return `for(${varKind} ${name}=${from}; ${name}<${to}; ${name}++)` + super.render(opts);
      }
      get names() {
        const names2 = addExprNames(super.names, this.from);
        return addExprNames(names2, this.to);
      }
    };
    var ForIter = class extends For {
      constructor(loop, varKind, name, iterable) {
        super();
        this.loop = loop;
        this.varKind = varKind;
        this.name = name;
        this.iterable = iterable;
      }
      render(opts) {
        return `for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})` + super.render(opts);
      }
      optimizeNames(names2, constants) {
        if (!super.optimizeNames(names2, constants))
          return;
        this.iterable = optimizeExpr(this.iterable, names2, constants);
        return this;
      }
      get names() {
        return addNames(super.names, this.iterable.names);
      }
    };
    var Func = class extends BlockNode {
      constructor(name, args, async) {
        super();
        this.name = name;
        this.args = args;
        this.async = async;
      }
      render(opts) {
        const _async = this.async ? "async " : "";
        return `${_async}function ${this.name}(${this.args})` + super.render(opts);
      }
    };
    Func.kind = "func";
    var Return = class extends ParentNode {
      render(opts) {
        return "return " + super.render(opts);
      }
    };
    Return.kind = "return";
    var Try = class extends BlockNode {
      render(opts) {
        let code = "try" + super.render(opts);
        if (this.catch)
          code += this.catch.render(opts);
        if (this.finally)
          code += this.finally.render(opts);
        return code;
      }
      optimizeNodes() {
        var _a, _b;
        super.optimizeNodes();
        (_a = this.catch) === null || _a === void 0 ? void 0 : _a.optimizeNodes();
        (_b = this.finally) === null || _b === void 0 ? void 0 : _b.optimizeNodes();
        return this;
      }
      optimizeNames(names2, constants) {
        var _a, _b;
        super.optimizeNames(names2, constants);
        (_a = this.catch) === null || _a === void 0 ? void 0 : _a.optimizeNames(names2, constants);
        (_b = this.finally) === null || _b === void 0 ? void 0 : _b.optimizeNames(names2, constants);
        return this;
      }
      get names() {
        const names2 = super.names;
        if (this.catch)
          addNames(names2, this.catch.names);
        if (this.finally)
          addNames(names2, this.finally.names);
        return names2;
      }
    };
    var Catch = class extends BlockNode {
      constructor(error) {
        super();
        this.error = error;
      }
      render(opts) {
        return `catch(${this.error})` + super.render(opts);
      }
    };
    Catch.kind = "catch";
    var Finally = class extends BlockNode {
      render(opts) {
        return "finally" + super.render(opts);
      }
    };
    Finally.kind = "finally";
    var CodeGen = class {
      constructor(extScope, opts = {}) {
        this._values = {};
        this._blockStarts = [];
        this._constants = {};
        this.opts = { ...opts, _n: opts.lines ? "\n" : "" };
        this._extScope = extScope;
        this._scope = new scope_1.Scope({ parent: extScope });
        this._nodes = [new Root()];
      }
      toString() {
        return this._root.render(this.opts);
      }
      // returns unique name in the internal scope
      name(prefix) {
        return this._scope.name(prefix);
      }
      // reserves unique name in the external scope
      scopeName(prefix) {
        return this._extScope.name(prefix);
      }
      // reserves unique name in the external scope and assigns value to it
      scopeValue(prefixOrName, value) {
        const name = this._extScope.value(prefixOrName, value);
        const vs = this._values[name.prefix] || (this._values[name.prefix] = /* @__PURE__ */ new Set());
        vs.add(name);
        return name;
      }
      getScopeValue(prefix, keyOrRef) {
        return this._extScope.getValue(prefix, keyOrRef);
      }
      // return code that assigns values in the external scope to the names that are used internally
      // (same names that were returned by gen.scopeName or gen.scopeValue)
      scopeRefs(scopeName) {
        return this._extScope.scopeRefs(scopeName, this._values);
      }
      scopeCode() {
        return this._extScope.scopeCode(this._values);
      }
      _def(varKind, nameOrPrefix, rhs, constant) {
        const name = this._scope.toName(nameOrPrefix);
        if (rhs !== void 0 && constant)
          this._constants[name.str] = rhs;
        this._leafNode(new Def(varKind, name, rhs));
        return name;
      }
      // `const` declaration (`var` in es5 mode)
      const(nameOrPrefix, rhs, _constant) {
        return this._def(scope_1.varKinds.const, nameOrPrefix, rhs, _constant);
      }
      // `let` declaration with optional assignment (`var` in es5 mode)
      let(nameOrPrefix, rhs, _constant) {
        return this._def(scope_1.varKinds.let, nameOrPrefix, rhs, _constant);
      }
      // `var` declaration with optional assignment
      var(nameOrPrefix, rhs, _constant) {
        return this._def(scope_1.varKinds.var, nameOrPrefix, rhs, _constant);
      }
      // assignment code
      assign(lhs, rhs, sideEffects) {
        return this._leafNode(new Assign(lhs, rhs, sideEffects));
      }
      // `+=` code
      add(lhs, rhs) {
        return this._leafNode(new AssignOp(lhs, exports.operators.ADD, rhs));
      }
      // appends passed SafeExpr to code or executes Block
      code(c) {
        if (typeof c == "function")
          c();
        else if (c !== code_1.nil)
          this._leafNode(new AnyCode(c));
        return this;
      }
      // returns code for object literal for the passed argument list of key-value pairs
      object(...keyValues) {
        const code = ["{"];
        for (const [key, value] of keyValues) {
          if (code.length > 1)
            code.push(",");
          code.push(key);
          if (key !== value || this.opts.es5) {
            code.push(":");
            (0, code_1.addCodeArg)(code, value);
          }
        }
        code.push("}");
        return new code_1._Code(code);
      }
      // `if` clause (or statement if `thenBody` and, optionally, `elseBody` are passed)
      if(condition, thenBody, elseBody) {
        this._blockNode(new If(condition));
        if (thenBody && elseBody) {
          this.code(thenBody).else().code(elseBody).endIf();
        } else if (thenBody) {
          this.code(thenBody).endIf();
        } else if (elseBody) {
          throw new Error('CodeGen: "else" body without "then" body');
        }
        return this;
      }
      // `else if` clause - invalid without `if` or after `else` clauses
      elseIf(condition) {
        return this._elseNode(new If(condition));
      }
      // `else` clause - only valid after `if` or `else if` clauses
      else() {
        return this._elseNode(new Else());
      }
      // end `if` statement (needed if gen.if was used only with condition)
      endIf() {
        return this._endBlockNode(If, Else);
      }
      _for(node, forBody) {
        this._blockNode(node);
        if (forBody)
          this.code(forBody).endFor();
        return this;
      }
      // a generic `for` clause (or statement if `forBody` is passed)
      for(iteration, forBody) {
        return this._for(new ForLoop(iteration), forBody);
      }
      // `for` statement for a range of values
      forRange(nameOrPrefix, from, to, forBody, varKind = this.opts.es5 ? scope_1.varKinds.var : scope_1.varKinds.let) {
        const name = this._scope.toName(nameOrPrefix);
        return this._for(new ForRange(varKind, name, from, to), () => forBody(name));
      }
      // `for-of` statement (in es5 mode replace with a normal for loop)
      forOf(nameOrPrefix, iterable, forBody, varKind = scope_1.varKinds.const) {
        const name = this._scope.toName(nameOrPrefix);
        if (this.opts.es5) {
          const arr = iterable instanceof code_1.Name ? iterable : this.var("_arr", iterable);
          return this.forRange("_i", 0, (0, code_1._)`${arr}.length`, (i) => {
            this.var(name, (0, code_1._)`${arr}[${i}]`);
            forBody(name);
          });
        }
        return this._for(new ForIter("of", varKind, name, iterable), () => forBody(name));
      }
      // `for-in` statement.
      // With option `ownProperties` replaced with a `for-of` loop for object keys
      forIn(nameOrPrefix, obj, forBody, varKind = this.opts.es5 ? scope_1.varKinds.var : scope_1.varKinds.const) {
        if (this.opts.ownProperties) {
          return this.forOf(nameOrPrefix, (0, code_1._)`Object.keys(${obj})`, forBody);
        }
        const name = this._scope.toName(nameOrPrefix);
        return this._for(new ForIter("in", varKind, name, obj), () => forBody(name));
      }
      // end `for` loop
      endFor() {
        return this._endBlockNode(For);
      }
      // `label` statement
      label(label) {
        return this._leafNode(new Label(label));
      }
      // `break` statement
      break(label) {
        return this._leafNode(new Break(label));
      }
      // `return` statement
      return(value) {
        const node = new Return();
        this._blockNode(node);
        this.code(value);
        if (node.nodes.length !== 1)
          throw new Error('CodeGen: "return" should have one node');
        return this._endBlockNode(Return);
      }
      // `try` statement
      try(tryBody, catchCode, finallyCode) {
        if (!catchCode && !finallyCode)
          throw new Error('CodeGen: "try" without "catch" and "finally"');
        const node = new Try();
        this._blockNode(node);
        this.code(tryBody);
        if (catchCode) {
          const error = this.name("e");
          this._currNode = node.catch = new Catch(error);
          catchCode(error);
        }
        if (finallyCode) {
          this._currNode = node.finally = new Finally();
          this.code(finallyCode);
        }
        return this._endBlockNode(Catch, Finally);
      }
      // `throw` statement
      throw(error) {
        return this._leafNode(new Throw(error));
      }
      // start self-balancing block
      block(body, nodeCount) {
        this._blockStarts.push(this._nodes.length);
        if (body)
          this.code(body).endBlock(nodeCount);
        return this;
      }
      // end the current self-balancing block
      endBlock(nodeCount) {
        const len = this._blockStarts.pop();
        if (len === void 0)
          throw new Error("CodeGen: not in self-balancing block");
        const toClose = this._nodes.length - len;
        if (toClose < 0 || nodeCount !== void 0 && toClose !== nodeCount) {
          throw new Error(`CodeGen: wrong number of nodes: ${toClose} vs ${nodeCount} expected`);
        }
        this._nodes.length = len;
        return this;
      }
      // `function` heading (or definition if funcBody is passed)
      func(name, args = code_1.nil, async, funcBody) {
        this._blockNode(new Func(name, args, async));
        if (funcBody)
          this.code(funcBody).endFunc();
        return this;
      }
      // end function definition
      endFunc() {
        return this._endBlockNode(Func);
      }
      optimize(n = 1) {
        while (n-- > 0) {
          this._root.optimizeNodes();
          this._root.optimizeNames(this._root.names, this._constants);
        }
      }
      _leafNode(node) {
        this._currNode.nodes.push(node);
        return this;
      }
      _blockNode(node) {
        this._currNode.nodes.push(node);
        this._nodes.push(node);
      }
      _endBlockNode(N1, N2) {
        const n = this._currNode;
        if (n instanceof N1 || N2 && n instanceof N2) {
          this._nodes.pop();
          return this;
        }
        throw new Error(`CodeGen: not in block "${N2 ? `${N1.kind}/${N2.kind}` : N1.kind}"`);
      }
      _elseNode(node) {
        const n = this._currNode;
        if (!(n instanceof If)) {
          throw new Error('CodeGen: "else" without "if"');
        }
        this._currNode = n.else = node;
        return this;
      }
      get _root() {
        return this._nodes[0];
      }
      get _currNode() {
        const ns = this._nodes;
        return ns[ns.length - 1];
      }
      set _currNode(node) {
        const ns = this._nodes;
        ns[ns.length - 1] = node;
      }
    };
    exports.CodeGen = CodeGen;
    function addNames(names2, from) {
      for (const n in from)
        names2[n] = (names2[n] || 0) + (from[n] || 0);
      return names2;
    }
    function addExprNames(names2, from) {
      return from instanceof code_1._CodeOrName ? addNames(names2, from.names) : names2;
    }
    function optimizeExpr(expr, names2, constants) {
      if (expr instanceof code_1.Name)
        return replaceName(expr);
      if (!canOptimize(expr))
        return expr;
      return new code_1._Code(expr._items.reduce((items, c) => {
        if (c instanceof code_1.Name)
          c = replaceName(c);
        if (c instanceof code_1._Code)
          items.push(...c._items);
        else
          items.push(c);
        return items;
      }, []));
      function replaceName(n) {
        const c = constants[n.str];
        if (c === void 0 || names2[n.str] !== 1)
          return n;
        delete names2[n.str];
        return c;
      }
      function canOptimize(e) {
        return e instanceof code_1._Code && e._items.some((c) => c instanceof code_1.Name && names2[c.str] === 1 && constants[c.str] !== void 0);
      }
    }
    function subtractNames(names2, from) {
      for (const n in from)
        names2[n] = (names2[n] || 0) - (from[n] || 0);
    }
    function not(x) {
      return typeof x == "boolean" || typeof x == "number" || x === null ? !x : (0, code_1._)`!${par(x)}`;
    }
    exports.not = not;
    var andCode = mappend(exports.operators.AND);
    function and(...args) {
      return args.reduce(andCode);
    }
    exports.and = and;
    var orCode = mappend(exports.operators.OR);
    function or(...args) {
      return args.reduce(orCode);
    }
    exports.or = or;
    function mappend(op) {
      return (x, y) => x === code_1.nil ? y : y === code_1.nil ? x : (0, code_1._)`${par(x)} ${op} ${par(y)}`;
    }
    function par(x) {
      return x instanceof code_1.Name ? x : (0, code_1._)`(${x})`;
    }
  }
});

// node_modules/ajv/dist/compile/util.js
var require_util = __commonJS({
  "node_modules/ajv/dist/compile/util.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.checkStrictMode = exports.getErrorPath = exports.Type = exports.useFunc = exports.setEvaluated = exports.evaluatedPropsToName = exports.mergeEvaluated = exports.eachItem = exports.unescapeJsonPointer = exports.escapeJsonPointer = exports.escapeFragment = exports.unescapeFragment = exports.schemaRefOrVal = exports.schemaHasRulesButRef = exports.schemaHasRules = exports.checkUnknownRules = exports.alwaysValidSchema = exports.toHash = void 0;
    var codegen_1 = require_codegen();
    var code_1 = require_code();
    function toHash(arr) {
      const hash = {};
      for (const item of arr)
        hash[item] = true;
      return hash;
    }
    exports.toHash = toHash;
    function alwaysValidSchema(it, schema) {
      if (typeof schema == "boolean")
        return schema;
      if (Object.keys(schema).length === 0)
        return true;
      checkUnknownRules(it, schema);
      return !schemaHasRules(schema, it.self.RULES.all);
    }
    exports.alwaysValidSchema = alwaysValidSchema;
    function checkUnknownRules(it, schema = it.schema) {
      const { opts, self } = it;
      if (!opts.strictSchema)
        return;
      if (typeof schema === "boolean")
        return;
      const rules = self.RULES.keywords;
      for (const key in schema) {
        if (!rules[key])
          checkStrictMode(it, `unknown keyword: "${key}"`);
      }
    }
    exports.checkUnknownRules = checkUnknownRules;
    function schemaHasRules(schema, rules) {
      if (typeof schema == "boolean")
        return !schema;
      for (const key in schema)
        if (rules[key])
          return true;
      return false;
    }
    exports.schemaHasRules = schemaHasRules;
    function schemaHasRulesButRef(schema, RULES) {
      if (typeof schema == "boolean")
        return !schema;
      for (const key in schema)
        if (key !== "$ref" && RULES.all[key])
          return true;
      return false;
    }
    exports.schemaHasRulesButRef = schemaHasRulesButRef;
    function schemaRefOrVal({ topSchemaRef, schemaPath }, schema, keyword, $data) {
      if (!$data) {
        if (typeof schema == "number" || typeof schema == "boolean")
          return schema;
        if (typeof schema == "string")
          return (0, codegen_1._)`${schema}`;
      }
      return (0, codegen_1._)`${topSchemaRef}${schemaPath}${(0, codegen_1.getProperty)(keyword)}`;
    }
    exports.schemaRefOrVal = schemaRefOrVal;
    function unescapeFragment(str) {
      return unescapeJsonPointer(decodeURIComponent(str));
    }
    exports.unescapeFragment = unescapeFragment;
    function escapeFragment(str) {
      return encodeURIComponent(escapeJsonPointer(str));
    }
    exports.escapeFragment = escapeFragment;
    function escapeJsonPointer(str) {
      if (typeof str == "number")
        return `${str}`;
      return str.replace(/~/g, "~0").replace(/\//g, "~1");
    }
    exports.escapeJsonPointer = escapeJsonPointer;
    function unescapeJsonPointer(str) {
      return str.replace(/~1/g, "/").replace(/~0/g, "~");
    }
    exports.unescapeJsonPointer = unescapeJsonPointer;
    function eachItem(xs, f) {
      if (Array.isArray(xs)) {
        for (const x of xs)
          f(x);
      } else {
        f(xs);
      }
    }
    exports.eachItem = eachItem;
    function makeMergeEvaluated({ mergeNames, mergeToName, mergeValues, resultToName }) {
      return (gen, from, to, toName) => {
        const res = to === void 0 ? from : to instanceof codegen_1.Name ? (from instanceof codegen_1.Name ? mergeNames(gen, from, to) : mergeToName(gen, from, to), to) : from instanceof codegen_1.Name ? (mergeToName(gen, to, from), from) : mergeValues(from, to);
        return toName === codegen_1.Name && !(res instanceof codegen_1.Name) ? resultToName(gen, res) : res;
      };
    }
    exports.mergeEvaluated = {
      props: makeMergeEvaluated({
        mergeNames: (gen, from, to) => gen.if((0, codegen_1._)`${to} !== true && ${from} !== undefined`, () => {
          gen.if((0, codegen_1._)`${from} === true`, () => gen.assign(to, true), () => gen.assign(to, (0, codegen_1._)`${to} || {}`).code((0, codegen_1._)`Object.assign(${to}, ${from})`));
        }),
        mergeToName: (gen, from, to) => gen.if((0, codegen_1._)`${to} !== true`, () => {
          if (from === true) {
            gen.assign(to, true);
          } else {
            gen.assign(to, (0, codegen_1._)`${to} || {}`);
            setEvaluated(gen, to, from);
          }
        }),
        mergeValues: (from, to) => from === true ? true : { ...from, ...to },
        resultToName: evaluatedPropsToName
      }),
      items: makeMergeEvaluated({
        mergeNames: (gen, from, to) => gen.if((0, codegen_1._)`${to} !== true && ${from} !== undefined`, () => gen.assign(to, (0, codegen_1._)`${from} === true ? true : ${to} > ${from} ? ${to} : ${from}`)),
        mergeToName: (gen, from, to) => gen.if((0, codegen_1._)`${to} !== true`, () => gen.assign(to, from === true ? true : (0, codegen_1._)`${to} > ${from} ? ${to} : ${from}`)),
        mergeValues: (from, to) => from === true ? true : Math.max(from, to),
        resultToName: (gen, items) => gen.var("items", items)
      })
    };
    function evaluatedPropsToName(gen, ps) {
      if (ps === true)
        return gen.var("props", true);
      const props = gen.var("props", (0, codegen_1._)`{}`);
      if (ps !== void 0)
        setEvaluated(gen, props, ps);
      return props;
    }
    exports.evaluatedPropsToName = evaluatedPropsToName;
    function setEvaluated(gen, props, ps) {
      Object.keys(ps).forEach((p) => gen.assign((0, codegen_1._)`${props}${(0, codegen_1.getProperty)(p)}`, true));
    }
    exports.setEvaluated = setEvaluated;
    var snippets = {};
    function useFunc(gen, f) {
      return gen.scopeValue("func", {
        ref: f,
        code: snippets[f.code] || (snippets[f.code] = new code_1._Code(f.code))
      });
    }
    exports.useFunc = useFunc;
    var Type;
    (function(Type2) {
      Type2[Type2["Num"] = 0] = "Num";
      Type2[Type2["Str"] = 1] = "Str";
    })(Type || (exports.Type = Type = {}));
    function getErrorPath(dataProp, dataPropType, jsPropertySyntax) {
      if (dataProp instanceof codegen_1.Name) {
        const isNumber = dataPropType === Type.Num;
        return jsPropertySyntax ? isNumber ? (0, codegen_1._)`"[" + ${dataProp} + "]"` : (0, codegen_1._)`"['" + ${dataProp} + "']"` : isNumber ? (0, codegen_1._)`"/" + ${dataProp}` : (0, codegen_1._)`"/" + ${dataProp}.replace(/~/g, "~0").replace(/\\//g, "~1")`;
      }
      return jsPropertySyntax ? (0, codegen_1.getProperty)(dataProp).toString() : "/" + escapeJsonPointer(dataProp);
    }
    exports.getErrorPath = getErrorPath;
    function checkStrictMode(it, msg, mode = it.opts.strictSchema) {
      if (!mode)
        return;
      msg = `strict mode: ${msg}`;
      if (mode === true)
        throw new Error(msg);
      it.self.logger.warn(msg);
    }
    exports.checkStrictMode = checkStrictMode;
  }
});

// node_modules/ajv/dist/compile/names.js
var require_names = __commonJS({
  "node_modules/ajv/dist/compile/names.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var names2 = {
      // validation function arguments
      data: new codegen_1.Name("data"),
      // data passed to validation function
      // args passed from referencing schema
      valCxt: new codegen_1.Name("valCxt"),
      // validation/data context - should not be used directly, it is destructured to the names below
      instancePath: new codegen_1.Name("instancePath"),
      parentData: new codegen_1.Name("parentData"),
      parentDataProperty: new codegen_1.Name("parentDataProperty"),
      rootData: new codegen_1.Name("rootData"),
      // root data - same as the data passed to the first/top validation function
      dynamicAnchors: new codegen_1.Name("dynamicAnchors"),
      // used to support recursiveRef and dynamicRef
      // function scoped variables
      vErrors: new codegen_1.Name("vErrors"),
      // null or array of validation errors
      errors: new codegen_1.Name("errors"),
      // counter of validation errors
      this: new codegen_1.Name("this"),
      // "globals"
      self: new codegen_1.Name("self"),
      scope: new codegen_1.Name("scope"),
      // JTD serialize/parse name for JSON string and position
      json: new codegen_1.Name("json"),
      jsonPos: new codegen_1.Name("jsonPos"),
      jsonLen: new codegen_1.Name("jsonLen"),
      jsonPart: new codegen_1.Name("jsonPart")
    };
    exports.default = names2;
  }
});

// node_modules/ajv/dist/compile/errors.js
var require_errors = __commonJS({
  "node_modules/ajv/dist/compile/errors.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.extendErrors = exports.resetErrorsCount = exports.reportExtraError = exports.reportError = exports.keyword$DataError = exports.keywordError = void 0;
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var names_1 = require_names();
    exports.keywordError = {
      message: ({ keyword }) => (0, codegen_1.str)`must pass "${keyword}" keyword validation`
    };
    exports.keyword$DataError = {
      message: ({ keyword, schemaType }) => schemaType ? (0, codegen_1.str)`"${keyword}" keyword must be ${schemaType} ($data)` : (0, codegen_1.str)`"${keyword}" keyword is invalid ($data)`
    };
    function reportError(cxt, error = exports.keywordError, errorPaths, overrideAllErrors) {
      const { it } = cxt;
      const { gen, compositeRule, allErrors } = it;
      const errObj = errorObjectCode(cxt, error, errorPaths);
      if (overrideAllErrors !== null && overrideAllErrors !== void 0 ? overrideAllErrors : compositeRule || allErrors) {
        addError(gen, errObj);
      } else {
        returnErrors(it, (0, codegen_1._)`[${errObj}]`);
      }
    }
    exports.reportError = reportError;
    function reportExtraError(cxt, error = exports.keywordError, errorPaths) {
      const { it } = cxt;
      const { gen, compositeRule, allErrors } = it;
      const errObj = errorObjectCode(cxt, error, errorPaths);
      addError(gen, errObj);
      if (!(compositeRule || allErrors)) {
        returnErrors(it, names_1.default.vErrors);
      }
    }
    exports.reportExtraError = reportExtraError;
    function resetErrorsCount(gen, errsCount) {
      gen.assign(names_1.default.errors, errsCount);
      gen.if((0, codegen_1._)`${names_1.default.vErrors} !== null`, () => gen.if(errsCount, () => gen.assign((0, codegen_1._)`${names_1.default.vErrors}.length`, errsCount), () => gen.assign(names_1.default.vErrors, null)));
    }
    exports.resetErrorsCount = resetErrorsCount;
    function extendErrors({ gen, keyword, schemaValue, data, errsCount, it }) {
      if (errsCount === void 0)
        throw new Error("ajv implementation error");
      const err = gen.name("err");
      gen.forRange("i", errsCount, names_1.default.errors, (i) => {
        gen.const(err, (0, codegen_1._)`${names_1.default.vErrors}[${i}]`);
        gen.if((0, codegen_1._)`${err}.instancePath === undefined`, () => gen.assign((0, codegen_1._)`${err}.instancePath`, (0, codegen_1.strConcat)(names_1.default.instancePath, it.errorPath)));
        gen.assign((0, codegen_1._)`${err}.schemaPath`, (0, codegen_1.str)`${it.errSchemaPath}/${keyword}`);
        if (it.opts.verbose) {
          gen.assign((0, codegen_1._)`${err}.schema`, schemaValue);
          gen.assign((0, codegen_1._)`${err}.data`, data);
        }
      });
    }
    exports.extendErrors = extendErrors;
    function addError(gen, errObj) {
      const err = gen.const("err", errObj);
      gen.if((0, codegen_1._)`${names_1.default.vErrors} === null`, () => gen.assign(names_1.default.vErrors, (0, codegen_1._)`[${err}]`), (0, codegen_1._)`${names_1.default.vErrors}.push(${err})`);
      gen.code((0, codegen_1._)`${names_1.default.errors}++`);
    }
    function returnErrors(it, errs) {
      const { gen, validateName, schemaEnv } = it;
      if (schemaEnv.$async) {
        gen.throw((0, codegen_1._)`new ${it.ValidationError}(${errs})`);
      } else {
        gen.assign((0, codegen_1._)`${validateName}.errors`, errs);
        gen.return(false);
      }
    }
    var E = {
      keyword: new codegen_1.Name("keyword"),
      schemaPath: new codegen_1.Name("schemaPath"),
      // also used in JTD errors
      params: new codegen_1.Name("params"),
      propertyName: new codegen_1.Name("propertyName"),
      message: new codegen_1.Name("message"),
      schema: new codegen_1.Name("schema"),
      parentSchema: new codegen_1.Name("parentSchema")
    };
    function errorObjectCode(cxt, error, errorPaths) {
      const { createErrors } = cxt.it;
      if (createErrors === false)
        return (0, codegen_1._)`{}`;
      return errorObject(cxt, error, errorPaths);
    }
    function errorObject(cxt, error, errorPaths = {}) {
      const { gen, it } = cxt;
      const keyValues = [
        errorInstancePath(it, errorPaths),
        errorSchemaPath(cxt, errorPaths)
      ];
      extraErrorProps(cxt, error, keyValues);
      return gen.object(...keyValues);
    }
    function errorInstancePath({ errorPath }, { instancePath }) {
      const instPath = instancePath ? (0, codegen_1.str)`${errorPath}${(0, util_1.getErrorPath)(instancePath, util_1.Type.Str)}` : errorPath;
      return [names_1.default.instancePath, (0, codegen_1.strConcat)(names_1.default.instancePath, instPath)];
    }
    function errorSchemaPath({ keyword, it: { errSchemaPath } }, { schemaPath, parentSchema }) {
      let schPath = parentSchema ? errSchemaPath : (0, codegen_1.str)`${errSchemaPath}/${keyword}`;
      if (schemaPath) {
        schPath = (0, codegen_1.str)`${schPath}${(0, util_1.getErrorPath)(schemaPath, util_1.Type.Str)}`;
      }
      return [E.schemaPath, schPath];
    }
    function extraErrorProps(cxt, { params, message }, keyValues) {
      const { keyword, data, schemaValue, it } = cxt;
      const { opts, propertyName, topSchemaRef, schemaPath } = it;
      keyValues.push([E.keyword, keyword], [E.params, typeof params == "function" ? params(cxt) : params || (0, codegen_1._)`{}`]);
      if (opts.messages) {
        keyValues.push([E.message, typeof message == "function" ? message(cxt) : message]);
      }
      if (opts.verbose) {
        keyValues.push([E.schema, schemaValue], [E.parentSchema, (0, codegen_1._)`${topSchemaRef}${schemaPath}`], [names_1.default.data, data]);
      }
      if (propertyName)
        keyValues.push([E.propertyName, propertyName]);
    }
  }
});

// node_modules/ajv/dist/compile/validate/boolSchema.js
var require_boolSchema = __commonJS({
  "node_modules/ajv/dist/compile/validate/boolSchema.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.boolOrEmptySchema = exports.topBoolOrEmptySchema = void 0;
    var errors_1 = require_errors();
    var codegen_1 = require_codegen();
    var names_1 = require_names();
    var boolError = {
      message: "boolean schema is false"
    };
    function topBoolOrEmptySchema(it) {
      const { gen, schema, validateName } = it;
      if (schema === false) {
        falseSchemaError(it, false);
      } else if (typeof schema == "object" && schema.$async === true) {
        gen.return(names_1.default.data);
      } else {
        gen.assign((0, codegen_1._)`${validateName}.errors`, null);
        gen.return(true);
      }
    }
    exports.topBoolOrEmptySchema = topBoolOrEmptySchema;
    function boolOrEmptySchema(it, valid) {
      const { gen, schema } = it;
      if (schema === false) {
        gen.var(valid, false);
        falseSchemaError(it);
      } else {
        gen.var(valid, true);
      }
    }
    exports.boolOrEmptySchema = boolOrEmptySchema;
    function falseSchemaError(it, overrideAllErrors) {
      const { gen, data } = it;
      const cxt = {
        gen,
        keyword: "false schema",
        data,
        schema: false,
        schemaCode: false,
        schemaValue: false,
        params: {},
        it
      };
      (0, errors_1.reportError)(cxt, boolError, void 0, overrideAllErrors);
    }
  }
});

// node_modules/ajv/dist/compile/rules.js
var require_rules = __commonJS({
  "node_modules/ajv/dist/compile/rules.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getRules = exports.isJSONType = void 0;
    var _jsonTypes = ["string", "number", "integer", "boolean", "null", "object", "array"];
    var jsonTypes = new Set(_jsonTypes);
    function isJSONType(x) {
      return typeof x == "string" && jsonTypes.has(x);
    }
    exports.isJSONType = isJSONType;
    function getRules() {
      const groups = {
        number: { type: "number", rules: [] },
        string: { type: "string", rules: [] },
        array: { type: "array", rules: [] },
        object: { type: "object", rules: [] }
      };
      return {
        types: { ...groups, integer: true, boolean: true, null: true },
        rules: [{ rules: [] }, groups.number, groups.string, groups.array, groups.object],
        post: { rules: [] },
        all: {},
        keywords: {}
      };
    }
    exports.getRules = getRules;
  }
});

// node_modules/ajv/dist/compile/validate/applicability.js
var require_applicability = __commonJS({
  "node_modules/ajv/dist/compile/validate/applicability.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.shouldUseRule = exports.shouldUseGroup = exports.schemaHasRulesForType = void 0;
    function schemaHasRulesForType({ schema, self }, type) {
      const group = self.RULES.types[type];
      return group && group !== true && shouldUseGroup(schema, group);
    }
    exports.schemaHasRulesForType = schemaHasRulesForType;
    function shouldUseGroup(schema, group) {
      return group.rules.some((rule) => shouldUseRule(schema, rule));
    }
    exports.shouldUseGroup = shouldUseGroup;
    function shouldUseRule(schema, rule) {
      var _a;
      return schema[rule.keyword] !== void 0 || ((_a = rule.definition.implements) === null || _a === void 0 ? void 0 : _a.some((kwd) => schema[kwd] !== void 0));
    }
    exports.shouldUseRule = shouldUseRule;
  }
});

// node_modules/ajv/dist/compile/validate/dataType.js
var require_dataType = __commonJS({
  "node_modules/ajv/dist/compile/validate/dataType.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.reportTypeError = exports.checkDataTypes = exports.checkDataType = exports.coerceAndCheckDataType = exports.getJSONTypes = exports.getSchemaTypes = exports.DataType = void 0;
    var rules_1 = require_rules();
    var applicability_1 = require_applicability();
    var errors_1 = require_errors();
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var DataType;
    (function(DataType2) {
      DataType2[DataType2["Correct"] = 0] = "Correct";
      DataType2[DataType2["Wrong"] = 1] = "Wrong";
    })(DataType || (exports.DataType = DataType = {}));
    function getSchemaTypes(schema) {
      const types = getJSONTypes(schema.type);
      const hasNull = types.includes("null");
      if (hasNull) {
        if (schema.nullable === false)
          throw new Error("type: null contradicts nullable: false");
      } else {
        if (!types.length && schema.nullable !== void 0) {
          throw new Error('"nullable" cannot be used without "type"');
        }
        if (schema.nullable === true)
          types.push("null");
      }
      return types;
    }
    exports.getSchemaTypes = getSchemaTypes;
    function getJSONTypes(ts) {
      const types = Array.isArray(ts) ? ts : ts ? [ts] : [];
      if (types.every(rules_1.isJSONType))
        return types;
      throw new Error("type must be JSONType or JSONType[]: " + types.join(","));
    }
    exports.getJSONTypes = getJSONTypes;
    function coerceAndCheckDataType(it, types) {
      const { gen, data, opts } = it;
      const coerceTo = coerceToTypes(types, opts.coerceTypes);
      const checkTypes = types.length > 0 && !(coerceTo.length === 0 && types.length === 1 && (0, applicability_1.schemaHasRulesForType)(it, types[0]));
      if (checkTypes) {
        const wrongType = checkDataTypes(types, data, opts.strictNumbers, DataType.Wrong);
        gen.if(wrongType, () => {
          if (coerceTo.length)
            coerceData(it, types, coerceTo);
          else
            reportTypeError(it);
        });
      }
      return checkTypes;
    }
    exports.coerceAndCheckDataType = coerceAndCheckDataType;
    var COERCIBLE = /* @__PURE__ */ new Set(["string", "number", "integer", "boolean", "null"]);
    function coerceToTypes(types, coerceTypes) {
      return coerceTypes ? types.filter((t) => COERCIBLE.has(t) || coerceTypes === "array" && t === "array") : [];
    }
    function coerceData(it, types, coerceTo) {
      const { gen, data, opts } = it;
      const dataType = gen.let("dataType", (0, codegen_1._)`typeof ${data}`);
      const coerced = gen.let("coerced", (0, codegen_1._)`undefined`);
      if (opts.coerceTypes === "array") {
        gen.if((0, codegen_1._)`${dataType} == 'object' && Array.isArray(${data}) && ${data}.length == 1`, () => gen.assign(data, (0, codegen_1._)`${data}[0]`).assign(dataType, (0, codegen_1._)`typeof ${data}`).if(checkDataTypes(types, data, opts.strictNumbers), () => gen.assign(coerced, data)));
      }
      gen.if((0, codegen_1._)`${coerced} !== undefined`);
      for (const t of coerceTo) {
        if (COERCIBLE.has(t) || t === "array" && opts.coerceTypes === "array") {
          coerceSpecificType(t);
        }
      }
      gen.else();
      reportTypeError(it);
      gen.endIf();
      gen.if((0, codegen_1._)`${coerced} !== undefined`, () => {
        gen.assign(data, coerced);
        assignParentData(it, coerced);
      });
      function coerceSpecificType(t) {
        switch (t) {
          case "string":
            gen.elseIf((0, codegen_1._)`${dataType} == "number" || ${dataType} == "boolean"`).assign(coerced, (0, codegen_1._)`"" + ${data}`).elseIf((0, codegen_1._)`${data} === null`).assign(coerced, (0, codegen_1._)`""`);
            return;
          case "number":
            gen.elseIf((0, codegen_1._)`${dataType} == "boolean" || ${data} === null
              || (${dataType} == "string" && ${data} && ${data} == +${data})`).assign(coerced, (0, codegen_1._)`+${data}`);
            return;
          case "integer":
            gen.elseIf((0, codegen_1._)`${dataType} === "boolean" || ${data} === null
              || (${dataType} === "string" && ${data} && ${data} == +${data} && !(${data} % 1))`).assign(coerced, (0, codegen_1._)`+${data}`);
            return;
          case "boolean":
            gen.elseIf((0, codegen_1._)`${data} === "false" || ${data} === 0 || ${data} === null`).assign(coerced, false).elseIf((0, codegen_1._)`${data} === "true" || ${data} === 1`).assign(coerced, true);
            return;
          case "null":
            gen.elseIf((0, codegen_1._)`${data} === "" || ${data} === 0 || ${data} === false`);
            gen.assign(coerced, null);
            return;
          case "array":
            gen.elseIf((0, codegen_1._)`${dataType} === "string" || ${dataType} === "number"
              || ${dataType} === "boolean" || ${data} === null`).assign(coerced, (0, codegen_1._)`[${data}]`);
        }
      }
    }
    function assignParentData({ gen, parentData, parentDataProperty }, expr) {
      gen.if((0, codegen_1._)`${parentData} !== undefined`, () => gen.assign((0, codegen_1._)`${parentData}[${parentDataProperty}]`, expr));
    }
    function checkDataType(dataType, data, strictNums, correct = DataType.Correct) {
      const EQ = correct === DataType.Correct ? codegen_1.operators.EQ : codegen_1.operators.NEQ;
      let cond;
      switch (dataType) {
        case "null":
          return (0, codegen_1._)`${data} ${EQ} null`;
        case "array":
          cond = (0, codegen_1._)`Array.isArray(${data})`;
          break;
        case "object":
          cond = (0, codegen_1._)`${data} && typeof ${data} == "object" && !Array.isArray(${data})`;
          break;
        case "integer":
          cond = numCond((0, codegen_1._)`!(${data} % 1) && !isNaN(${data})`);
          break;
        case "number":
          cond = numCond();
          break;
        default:
          return (0, codegen_1._)`typeof ${data} ${EQ} ${dataType}`;
      }
      return correct === DataType.Correct ? cond : (0, codegen_1.not)(cond);
      function numCond(_cond = codegen_1.nil) {
        return (0, codegen_1.and)((0, codegen_1._)`typeof ${data} == "number"`, _cond, strictNums ? (0, codegen_1._)`isFinite(${data})` : codegen_1.nil);
      }
    }
    exports.checkDataType = checkDataType;
    function checkDataTypes(dataTypes, data, strictNums, correct) {
      if (dataTypes.length === 1) {
        return checkDataType(dataTypes[0], data, strictNums, correct);
      }
      let cond;
      const types = (0, util_1.toHash)(dataTypes);
      if (types.array && types.object) {
        const notObj = (0, codegen_1._)`typeof ${data} != "object"`;
        cond = types.null ? notObj : (0, codegen_1._)`!${data} || ${notObj}`;
        delete types.null;
        delete types.array;
        delete types.object;
      } else {
        cond = codegen_1.nil;
      }
      if (types.number)
        delete types.integer;
      for (const t in types)
        cond = (0, codegen_1.and)(cond, checkDataType(t, data, strictNums, correct));
      return cond;
    }
    exports.checkDataTypes = checkDataTypes;
    var typeError = {
      message: ({ schema }) => `must be ${schema}`,
      params: ({ schema, schemaValue }) => typeof schema == "string" ? (0, codegen_1._)`{type: ${schema}}` : (0, codegen_1._)`{type: ${schemaValue}}`
    };
    function reportTypeError(it) {
      const cxt = getTypeErrorContext(it);
      (0, errors_1.reportError)(cxt, typeError);
    }
    exports.reportTypeError = reportTypeError;
    function getTypeErrorContext(it) {
      const { gen, data, schema } = it;
      const schemaCode = (0, util_1.schemaRefOrVal)(it, schema, "type");
      return {
        gen,
        keyword: "type",
        data,
        schema: schema.type,
        schemaCode,
        schemaValue: schemaCode,
        parentSchema: schema,
        params: {},
        it
      };
    }
  }
});

// node_modules/ajv/dist/compile/validate/defaults.js
var require_defaults = __commonJS({
  "node_modules/ajv/dist/compile/validate/defaults.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.assignDefaults = void 0;
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    function assignDefaults(it, ty) {
      const { properties, items } = it.schema;
      if (ty === "object" && properties) {
        for (const key in properties) {
          assignDefault(it, key, properties[key].default);
        }
      } else if (ty === "array" && Array.isArray(items)) {
        items.forEach((sch, i) => assignDefault(it, i, sch.default));
      }
    }
    exports.assignDefaults = assignDefaults;
    function assignDefault(it, prop, defaultValue) {
      const { gen, compositeRule, data, opts } = it;
      if (defaultValue === void 0)
        return;
      const childData = (0, codegen_1._)`${data}${(0, codegen_1.getProperty)(prop)}`;
      if (compositeRule) {
        (0, util_1.checkStrictMode)(it, `default is ignored for: ${childData}`);
        return;
      }
      let condition = (0, codegen_1._)`${childData} === undefined`;
      if (opts.useDefaults === "empty") {
        condition = (0, codegen_1._)`${condition} || ${childData} === null || ${childData} === ""`;
      }
      gen.if(condition, (0, codegen_1._)`${childData} = ${(0, codegen_1.stringify)(defaultValue)}`);
    }
  }
});

// node_modules/ajv/dist/vocabularies/code.js
var require_code2 = __commonJS({
  "node_modules/ajv/dist/vocabularies/code.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateUnion = exports.validateArray = exports.usePattern = exports.callValidateCode = exports.schemaProperties = exports.allSchemaProperties = exports.noPropertyInData = exports.propertyInData = exports.isOwnProperty = exports.hasPropFunc = exports.reportMissingProp = exports.checkMissingProp = exports.checkReportMissingProp = void 0;
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var names_1 = require_names();
    var util_2 = require_util();
    function checkReportMissingProp(cxt, prop) {
      const { gen, data, it } = cxt;
      gen.if(noPropertyInData(gen, data, prop, it.opts.ownProperties), () => {
        cxt.setParams({ missingProperty: (0, codegen_1._)`${prop}` }, true);
        cxt.error();
      });
    }
    exports.checkReportMissingProp = checkReportMissingProp;
    function checkMissingProp({ gen, data, it: { opts } }, properties, missing) {
      return (0, codegen_1.or)(...properties.map((prop) => (0, codegen_1.and)(noPropertyInData(gen, data, prop, opts.ownProperties), (0, codegen_1._)`${missing} = ${prop}`)));
    }
    exports.checkMissingProp = checkMissingProp;
    function reportMissingProp(cxt, missing) {
      cxt.setParams({ missingProperty: missing }, true);
      cxt.error();
    }
    exports.reportMissingProp = reportMissingProp;
    function hasPropFunc(gen) {
      return gen.scopeValue("func", {
        // eslint-disable-next-line @typescript-eslint/unbound-method
        ref: Object.prototype.hasOwnProperty,
        code: (0, codegen_1._)`Object.prototype.hasOwnProperty`
      });
    }
    exports.hasPropFunc = hasPropFunc;
    function isOwnProperty(gen, data, property) {
      return (0, codegen_1._)`${hasPropFunc(gen)}.call(${data}, ${property})`;
    }
    exports.isOwnProperty = isOwnProperty;
    function propertyInData(gen, data, property, ownProperties) {
      const cond = (0, codegen_1._)`${data}${(0, codegen_1.getProperty)(property)} !== undefined`;
      return ownProperties ? (0, codegen_1._)`${cond} && ${isOwnProperty(gen, data, property)}` : cond;
    }
    exports.propertyInData = propertyInData;
    function noPropertyInData(gen, data, property, ownProperties) {
      const cond = (0, codegen_1._)`${data}${(0, codegen_1.getProperty)(property)} === undefined`;
      return ownProperties ? (0, codegen_1.or)(cond, (0, codegen_1.not)(isOwnProperty(gen, data, property))) : cond;
    }
    exports.noPropertyInData = noPropertyInData;
    function allSchemaProperties(schemaMap) {
      return schemaMap ? Object.keys(schemaMap).filter((p) => p !== "__proto__") : [];
    }
    exports.allSchemaProperties = allSchemaProperties;
    function schemaProperties(it, schemaMap) {
      return allSchemaProperties(schemaMap).filter((p) => !(0, util_1.alwaysValidSchema)(it, schemaMap[p]));
    }
    exports.schemaProperties = schemaProperties;
    function callValidateCode({ schemaCode, data, it: { gen, topSchemaRef, schemaPath, errorPath }, it }, func, context, passSchema) {
      const dataAndSchema = passSchema ? (0, codegen_1._)`${schemaCode}, ${data}, ${topSchemaRef}${schemaPath}` : data;
      const valCxt = [
        [names_1.default.instancePath, (0, codegen_1.strConcat)(names_1.default.instancePath, errorPath)],
        [names_1.default.parentData, it.parentData],
        [names_1.default.parentDataProperty, it.parentDataProperty],
        [names_1.default.rootData, names_1.default.rootData]
      ];
      if (it.opts.dynamicRef)
        valCxt.push([names_1.default.dynamicAnchors, names_1.default.dynamicAnchors]);
      const args = (0, codegen_1._)`${dataAndSchema}, ${gen.object(...valCxt)}`;
      return context !== codegen_1.nil ? (0, codegen_1._)`${func}.call(${context}, ${args})` : (0, codegen_1._)`${func}(${args})`;
    }
    exports.callValidateCode = callValidateCode;
    var newRegExp = (0, codegen_1._)`new RegExp`;
    function usePattern({ gen, it: { opts } }, pattern) {
      const u = opts.unicodeRegExp ? "u" : "";
      const { regExp } = opts.code;
      const rx = regExp(pattern, u);
      return gen.scopeValue("pattern", {
        key: rx.toString(),
        ref: rx,
        code: (0, codegen_1._)`${regExp.code === "new RegExp" ? newRegExp : (0, util_2.useFunc)(gen, regExp)}(${pattern}, ${u})`
      });
    }
    exports.usePattern = usePattern;
    function validateArray(cxt) {
      const { gen, data, keyword, it } = cxt;
      const valid = gen.name("valid");
      if (it.allErrors) {
        const validArr = gen.let("valid", true);
        validateItems(() => gen.assign(validArr, false));
        return validArr;
      }
      gen.var(valid, true);
      validateItems(() => gen.break());
      return valid;
      function validateItems(notValid) {
        const len = gen.const("len", (0, codegen_1._)`${data}.length`);
        gen.forRange("i", 0, len, (i) => {
          cxt.subschema({
            keyword,
            dataProp: i,
            dataPropType: util_1.Type.Num
          }, valid);
          gen.if((0, codegen_1.not)(valid), notValid);
        });
      }
    }
    exports.validateArray = validateArray;
    function validateUnion(cxt) {
      const { gen, schema, keyword, it } = cxt;
      if (!Array.isArray(schema))
        throw new Error("ajv implementation error");
      const alwaysValid = schema.some((sch) => (0, util_1.alwaysValidSchema)(it, sch));
      if (alwaysValid && !it.opts.unevaluated)
        return;
      const valid = gen.let("valid", false);
      const schValid = gen.name("_valid");
      gen.block(() => schema.forEach((_sch, i) => {
        const schCxt = cxt.subschema({
          keyword,
          schemaProp: i,
          compositeRule: true
        }, schValid);
        gen.assign(valid, (0, codegen_1._)`${valid} || ${schValid}`);
        const merged = cxt.mergeValidEvaluated(schCxt, schValid);
        if (!merged)
          gen.if((0, codegen_1.not)(valid));
      }));
      cxt.result(valid, () => cxt.reset(), () => cxt.error(true));
    }
    exports.validateUnion = validateUnion;
  }
});

// node_modules/ajv/dist/compile/validate/keyword.js
var require_keyword = __commonJS({
  "node_modules/ajv/dist/compile/validate/keyword.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateKeywordUsage = exports.validSchemaType = exports.funcKeywordCode = exports.macroKeywordCode = void 0;
    var codegen_1 = require_codegen();
    var names_1 = require_names();
    var code_1 = require_code2();
    var errors_1 = require_errors();
    function macroKeywordCode(cxt, def) {
      const { gen, keyword, schema, parentSchema, it } = cxt;
      const macroSchema = def.macro.call(it.self, schema, parentSchema, it);
      const schemaRef = useKeyword(gen, keyword, macroSchema);
      if (it.opts.validateSchema !== false)
        it.self.validateSchema(macroSchema, true);
      const valid = gen.name("valid");
      cxt.subschema({
        schema: macroSchema,
        schemaPath: codegen_1.nil,
        errSchemaPath: `${it.errSchemaPath}/${keyword}`,
        topSchemaRef: schemaRef,
        compositeRule: true
      }, valid);
      cxt.pass(valid, () => cxt.error(true));
    }
    exports.macroKeywordCode = macroKeywordCode;
    function funcKeywordCode(cxt, def) {
      var _a;
      const { gen, keyword, schema, parentSchema, $data, it } = cxt;
      checkAsyncKeyword(it, def);
      const validate = !$data && def.compile ? def.compile.call(it.self, schema, parentSchema, it) : def.validate;
      const validateRef = useKeyword(gen, keyword, validate);
      const valid = gen.let("valid");
      cxt.block$data(valid, validateKeyword);
      cxt.ok((_a = def.valid) !== null && _a !== void 0 ? _a : valid);
      function validateKeyword() {
        if (def.errors === false) {
          assignValid();
          if (def.modifying)
            modifyData(cxt);
          reportErrs(() => cxt.error());
        } else {
          const ruleErrs = def.async ? validateAsync() : validateSync();
          if (def.modifying)
            modifyData(cxt);
          reportErrs(() => addErrs(cxt, ruleErrs));
        }
      }
      function validateAsync() {
        const ruleErrs = gen.let("ruleErrs", null);
        gen.try(() => assignValid((0, codegen_1._)`await `), (e) => gen.assign(valid, false).if((0, codegen_1._)`${e} instanceof ${it.ValidationError}`, () => gen.assign(ruleErrs, (0, codegen_1._)`${e}.errors`), () => gen.throw(e)));
        return ruleErrs;
      }
      function validateSync() {
        const validateErrs = (0, codegen_1._)`${validateRef}.errors`;
        gen.assign(validateErrs, null);
        assignValid(codegen_1.nil);
        return validateErrs;
      }
      function assignValid(_await = def.async ? (0, codegen_1._)`await ` : codegen_1.nil) {
        const passCxt = it.opts.passContext ? names_1.default.this : names_1.default.self;
        const passSchema = !("compile" in def && !$data || def.schema === false);
        gen.assign(valid, (0, codegen_1._)`${_await}${(0, code_1.callValidateCode)(cxt, validateRef, passCxt, passSchema)}`, def.modifying);
      }
      function reportErrs(errors) {
        var _a2;
        gen.if((0, codegen_1.not)((_a2 = def.valid) !== null && _a2 !== void 0 ? _a2 : valid), errors);
      }
    }
    exports.funcKeywordCode = funcKeywordCode;
    function modifyData(cxt) {
      const { gen, data, it } = cxt;
      gen.if(it.parentData, () => gen.assign(data, (0, codegen_1._)`${it.parentData}[${it.parentDataProperty}]`));
    }
    function addErrs(cxt, errs) {
      const { gen } = cxt;
      gen.if((0, codegen_1._)`Array.isArray(${errs})`, () => {
        gen.assign(names_1.default.vErrors, (0, codegen_1._)`${names_1.default.vErrors} === null ? ${errs} : ${names_1.default.vErrors}.concat(${errs})`).assign(names_1.default.errors, (0, codegen_1._)`${names_1.default.vErrors}.length`);
        (0, errors_1.extendErrors)(cxt);
      }, () => cxt.error());
    }
    function checkAsyncKeyword({ schemaEnv }, def) {
      if (def.async && !schemaEnv.$async)
        throw new Error("async keyword in sync schema");
    }
    function useKeyword(gen, keyword, result) {
      if (result === void 0)
        throw new Error(`keyword "${keyword}" failed to compile`);
      return gen.scopeValue("keyword", typeof result == "function" ? { ref: result } : { ref: result, code: (0, codegen_1.stringify)(result) });
    }
    function validSchemaType(schema, schemaType, allowUndefined = false) {
      return !schemaType.length || schemaType.some((st) => st === "array" ? Array.isArray(schema) : st === "object" ? schema && typeof schema == "object" && !Array.isArray(schema) : typeof schema == st || allowUndefined && typeof schema == "undefined");
    }
    exports.validSchemaType = validSchemaType;
    function validateKeywordUsage({ schema, opts, self, errSchemaPath }, def, keyword) {
      if (Array.isArray(def.keyword) ? !def.keyword.includes(keyword) : def.keyword !== keyword) {
        throw new Error("ajv implementation error");
      }
      const deps = def.dependencies;
      if (deps === null || deps === void 0 ? void 0 : deps.some((kwd) => !Object.prototype.hasOwnProperty.call(schema, kwd))) {
        throw new Error(`parent schema must have dependencies of ${keyword}: ${deps.join(",")}`);
      }
      if (def.validateSchema) {
        const valid = def.validateSchema(schema[keyword]);
        if (!valid) {
          const msg = `keyword "${keyword}" value is invalid at path "${errSchemaPath}": ` + self.errorsText(def.validateSchema.errors);
          if (opts.validateSchema === "log")
            self.logger.error(msg);
          else
            throw new Error(msg);
        }
      }
    }
    exports.validateKeywordUsage = validateKeywordUsage;
  }
});

// node_modules/ajv/dist/compile/validate/subschema.js
var require_subschema = __commonJS({
  "node_modules/ajv/dist/compile/validate/subschema.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.extendSubschemaMode = exports.extendSubschemaData = exports.getSubschema = void 0;
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    function getSubschema(it, { keyword, schemaProp, schema, schemaPath, errSchemaPath, topSchemaRef }) {
      if (keyword !== void 0 && schema !== void 0) {
        throw new Error('both "keyword" and "schema" passed, only one allowed');
      }
      if (keyword !== void 0) {
        const sch = it.schema[keyword];
        return schemaProp === void 0 ? {
          schema: sch,
          schemaPath: (0, codegen_1._)`${it.schemaPath}${(0, codegen_1.getProperty)(keyword)}`,
          errSchemaPath: `${it.errSchemaPath}/${keyword}`
        } : {
          schema: sch[schemaProp],
          schemaPath: (0, codegen_1._)`${it.schemaPath}${(0, codegen_1.getProperty)(keyword)}${(0, codegen_1.getProperty)(schemaProp)}`,
          errSchemaPath: `${it.errSchemaPath}/${keyword}/${(0, util_1.escapeFragment)(schemaProp)}`
        };
      }
      if (schema !== void 0) {
        if (schemaPath === void 0 || errSchemaPath === void 0 || topSchemaRef === void 0) {
          throw new Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"');
        }
        return {
          schema,
          schemaPath,
          topSchemaRef,
          errSchemaPath
        };
      }
      throw new Error('either "keyword" or "schema" must be passed');
    }
    exports.getSubschema = getSubschema;
    function extendSubschemaData(subschema, it, { dataProp, dataPropType: dpType, data, dataTypes, propertyName }) {
      if (data !== void 0 && dataProp !== void 0) {
        throw new Error('both "data" and "dataProp" passed, only one allowed');
      }
      const { gen } = it;
      if (dataProp !== void 0) {
        const { errorPath, dataPathArr, opts } = it;
        const nextData = gen.let("data", (0, codegen_1._)`${it.data}${(0, codegen_1.getProperty)(dataProp)}`, true);
        dataContextProps(nextData);
        subschema.errorPath = (0, codegen_1.str)`${errorPath}${(0, util_1.getErrorPath)(dataProp, dpType, opts.jsPropertySyntax)}`;
        subschema.parentDataProperty = (0, codegen_1._)`${dataProp}`;
        subschema.dataPathArr = [...dataPathArr, subschema.parentDataProperty];
      }
      if (data !== void 0) {
        const nextData = data instanceof codegen_1.Name ? data : gen.let("data", data, true);
        dataContextProps(nextData);
        if (propertyName !== void 0)
          subschema.propertyName = propertyName;
      }
      if (dataTypes)
        subschema.dataTypes = dataTypes;
      function dataContextProps(_nextData) {
        subschema.data = _nextData;
        subschema.dataLevel = it.dataLevel + 1;
        subschema.dataTypes = [];
        it.definedProperties = /* @__PURE__ */ new Set();
        subschema.parentData = it.data;
        subschema.dataNames = [...it.dataNames, _nextData];
      }
    }
    exports.extendSubschemaData = extendSubschemaData;
    function extendSubschemaMode(subschema, { jtdDiscriminator, jtdMetadata, compositeRule, createErrors, allErrors }) {
      if (compositeRule !== void 0)
        subschema.compositeRule = compositeRule;
      if (createErrors !== void 0)
        subschema.createErrors = createErrors;
      if (allErrors !== void 0)
        subschema.allErrors = allErrors;
      subschema.jtdDiscriminator = jtdDiscriminator;
      subschema.jtdMetadata = jtdMetadata;
    }
    exports.extendSubschemaMode = extendSubschemaMode;
  }
});

// node_modules/fast-deep-equal/index.js
var require_fast_deep_equal = __commonJS({
  "node_modules/fast-deep-equal/index.js"(exports, module) {
    "use strict";
    module.exports = function equal(a, b) {
      if (a === b) return true;
      if (a && b && typeof a == "object" && typeof b == "object") {
        if (a.constructor !== b.constructor) return false;
        var length, i, keys;
        if (Array.isArray(a)) {
          length = a.length;
          if (length != b.length) return false;
          for (i = length; i-- !== 0; )
            if (!equal(a[i], b[i])) return false;
          return true;
        }
        if (a.constructor === RegExp) return a.source === b.source && a.flags === b.flags;
        if (a.valueOf !== Object.prototype.valueOf) return a.valueOf() === b.valueOf();
        if (a.toString !== Object.prototype.toString) return a.toString() === b.toString();
        keys = Object.keys(a);
        length = keys.length;
        if (length !== Object.keys(b).length) return false;
        for (i = length; i-- !== 0; )
          if (!Object.prototype.hasOwnProperty.call(b, keys[i])) return false;
        for (i = length; i-- !== 0; ) {
          var key = keys[i];
          if (!equal(a[key], b[key])) return false;
        }
        return true;
      }
      return a !== a && b !== b;
    };
  }
});

// node_modules/json-schema-traverse/index.js
var require_json_schema_traverse = __commonJS({
  "node_modules/json-schema-traverse/index.js"(exports, module) {
    "use strict";
    var traverse = module.exports = function(schema, opts, cb) {
      if (typeof opts == "function") {
        cb = opts;
        opts = {};
      }
      cb = opts.cb || cb;
      var pre = typeof cb == "function" ? cb : cb.pre || function() {
      };
      var post = cb.post || function() {
      };
      _traverse(opts, pre, post, schema, "", schema);
    };
    traverse.keywords = {
      additionalItems: true,
      items: true,
      contains: true,
      additionalProperties: true,
      propertyNames: true,
      not: true,
      if: true,
      then: true,
      else: true
    };
    traverse.arrayKeywords = {
      items: true,
      allOf: true,
      anyOf: true,
      oneOf: true
    };
    traverse.propsKeywords = {
      $defs: true,
      definitions: true,
      properties: true,
      patternProperties: true,
      dependencies: true
    };
    traverse.skipKeywords = {
      default: true,
      enum: true,
      const: true,
      required: true,
      maximum: true,
      minimum: true,
      exclusiveMaximum: true,
      exclusiveMinimum: true,
      multipleOf: true,
      maxLength: true,
      minLength: true,
      pattern: true,
      format: true,
      maxItems: true,
      minItems: true,
      uniqueItems: true,
      maxProperties: true,
      minProperties: true
    };
    function _traverse(opts, pre, post, schema, jsonPtr, rootSchema, parentJsonPtr, parentKeyword, parentSchema, keyIndex) {
      if (schema && typeof schema == "object" && !Array.isArray(schema)) {
        pre(schema, jsonPtr, rootSchema, parentJsonPtr, parentKeyword, parentSchema, keyIndex);
        for (var key in schema) {
          var sch = schema[key];
          if (Array.isArray(sch)) {
            if (key in traverse.arrayKeywords) {
              for (var i = 0; i < sch.length; i++)
                _traverse(opts, pre, post, sch[i], jsonPtr + "/" + key + "/" + i, rootSchema, jsonPtr, key, schema, i);
            }
          } else if (key in traverse.propsKeywords) {
            if (sch && typeof sch == "object") {
              for (var prop in sch)
                _traverse(opts, pre, post, sch[prop], jsonPtr + "/" + key + "/" + escapeJsonPtr(prop), rootSchema, jsonPtr, key, schema, prop);
            }
          } else if (key in traverse.keywords || opts.allKeys && !(key in traverse.skipKeywords)) {
            _traverse(opts, pre, post, sch, jsonPtr + "/" + key, rootSchema, jsonPtr, key, schema);
          }
        }
        post(schema, jsonPtr, rootSchema, parentJsonPtr, parentKeyword, parentSchema, keyIndex);
      }
    }
    function escapeJsonPtr(str) {
      return str.replace(/~/g, "~0").replace(/\//g, "~1");
    }
  }
});

// node_modules/ajv/dist/compile/resolve.js
var require_resolve = __commonJS({
  "node_modules/ajv/dist/compile/resolve.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getSchemaRefs = exports.resolveUrl = exports.normalizeId = exports._getFullPath = exports.getFullPath = exports.inlineRef = void 0;
    var util_1 = require_util();
    var equal = require_fast_deep_equal();
    var traverse = require_json_schema_traverse();
    var SIMPLE_INLINED = /* @__PURE__ */ new Set([
      "type",
      "format",
      "pattern",
      "maxLength",
      "minLength",
      "maxProperties",
      "minProperties",
      "maxItems",
      "minItems",
      "maximum",
      "minimum",
      "uniqueItems",
      "multipleOf",
      "required",
      "enum",
      "const"
    ]);
    function inlineRef(schema, limit = true) {
      if (typeof schema == "boolean")
        return true;
      if (limit === true)
        return !hasRef(schema);
      if (!limit)
        return false;
      return countKeys(schema) <= limit;
    }
    exports.inlineRef = inlineRef;
    var REF_KEYWORDS = /* @__PURE__ */ new Set([
      "$ref",
      "$recursiveRef",
      "$recursiveAnchor",
      "$dynamicRef",
      "$dynamicAnchor"
    ]);
    function hasRef(schema) {
      for (const key in schema) {
        if (REF_KEYWORDS.has(key))
          return true;
        const sch = schema[key];
        if (Array.isArray(sch) && sch.some(hasRef))
          return true;
        if (typeof sch == "object" && hasRef(sch))
          return true;
      }
      return false;
    }
    function countKeys(schema) {
      let count = 0;
      for (const key in schema) {
        if (key === "$ref")
          return Infinity;
        count++;
        if (SIMPLE_INLINED.has(key))
          continue;
        if (typeof schema[key] == "object") {
          (0, util_1.eachItem)(schema[key], (sch) => count += countKeys(sch));
        }
        if (count === Infinity)
          return Infinity;
      }
      return count;
    }
    function getFullPath(resolver, id = "", normalize) {
      if (normalize !== false)
        id = normalizeId(id);
      const p = resolver.parse(id);
      return _getFullPath(resolver, p);
    }
    exports.getFullPath = getFullPath;
    function _getFullPath(resolver, p) {
      const serialized = resolver.serialize(p);
      return serialized.split("#")[0] + "#";
    }
    exports._getFullPath = _getFullPath;
    var TRAILING_SLASH_HASH = /#\/?$/;
    function normalizeId(id) {
      return id ? id.replace(TRAILING_SLASH_HASH, "") : "";
    }
    exports.normalizeId = normalizeId;
    function resolveUrl(resolver, baseId, id) {
      id = normalizeId(id);
      return resolver.resolve(baseId, id);
    }
    exports.resolveUrl = resolveUrl;
    var ANCHOR = /^[a-z_][-a-z0-9._]*$/i;
    function getSchemaRefs(schema, baseId) {
      if (typeof schema == "boolean")
        return {};
      const { schemaId, uriResolver } = this.opts;
      const schId = normalizeId(schema[schemaId] || baseId);
      const baseIds = { "": schId };
      const pathPrefix = getFullPath(uriResolver, schId, false);
      const localRefs = {};
      const schemaRefs = /* @__PURE__ */ new Set();
      traverse(schema, { allKeys: true }, (sch, jsonPtr, _, parentJsonPtr) => {
        if (parentJsonPtr === void 0)
          return;
        const fullPath = pathPrefix + jsonPtr;
        let innerBaseId = baseIds[parentJsonPtr];
        if (typeof sch[schemaId] == "string")
          innerBaseId = addRef.call(this, sch[schemaId]);
        addAnchor.call(this, sch.$anchor);
        addAnchor.call(this, sch.$dynamicAnchor);
        baseIds[jsonPtr] = innerBaseId;
        function addRef(ref) {
          const _resolve = this.opts.uriResolver.resolve;
          ref = normalizeId(innerBaseId ? _resolve(innerBaseId, ref) : ref);
          if (schemaRefs.has(ref))
            throw ambiguos(ref);
          schemaRefs.add(ref);
          let schOrRef = this.refs[ref];
          if (typeof schOrRef == "string")
            schOrRef = this.refs[schOrRef];
          if (typeof schOrRef == "object") {
            checkAmbiguosRef(sch, schOrRef.schema, ref);
          } else if (ref !== normalizeId(fullPath)) {
            if (ref[0] === "#") {
              checkAmbiguosRef(sch, localRefs[ref], ref);
              localRefs[ref] = sch;
            } else {
              this.refs[ref] = fullPath;
            }
          }
          return ref;
        }
        function addAnchor(anchor) {
          if (typeof anchor == "string") {
            if (!ANCHOR.test(anchor))
              throw new Error(`invalid anchor "${anchor}"`);
            addRef.call(this, `#${anchor}`);
          }
        }
      });
      return localRefs;
      function checkAmbiguosRef(sch1, sch2, ref) {
        if (sch2 !== void 0 && !equal(sch1, sch2))
          throw ambiguos(ref);
      }
      function ambiguos(ref) {
        return new Error(`reference "${ref}" resolves to more than one schema`);
      }
    }
    exports.getSchemaRefs = getSchemaRefs;
  }
});

// node_modules/ajv/dist/compile/validate/index.js
var require_validate = __commonJS({
  "node_modules/ajv/dist/compile/validate/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getData = exports.KeywordCxt = exports.validateFunctionCode = void 0;
    var boolSchema_1 = require_boolSchema();
    var dataType_1 = require_dataType();
    var applicability_1 = require_applicability();
    var dataType_2 = require_dataType();
    var defaults_1 = require_defaults();
    var keyword_1 = require_keyword();
    var subschema_1 = require_subschema();
    var codegen_1 = require_codegen();
    var names_1 = require_names();
    var resolve_1 = require_resolve();
    var util_1 = require_util();
    var errors_1 = require_errors();
    function validateFunctionCode(it) {
      if (isSchemaObj(it)) {
        checkKeywords(it);
        if (schemaCxtHasRules(it)) {
          topSchemaObjCode(it);
          return;
        }
      }
      validateFunction(it, () => (0, boolSchema_1.topBoolOrEmptySchema)(it));
    }
    exports.validateFunctionCode = validateFunctionCode;
    function validateFunction({ gen, validateName, schema, schemaEnv, opts }, body) {
      if (opts.code.es5) {
        gen.func(validateName, (0, codegen_1._)`${names_1.default.data}, ${names_1.default.valCxt}`, schemaEnv.$async, () => {
          gen.code((0, codegen_1._)`"use strict"; ${funcSourceUrl(schema, opts)}`);
          destructureValCxtES5(gen, opts);
          gen.code(body);
        });
      } else {
        gen.func(validateName, (0, codegen_1._)`${names_1.default.data}, ${destructureValCxt(opts)}`, schemaEnv.$async, () => gen.code(funcSourceUrl(schema, opts)).code(body));
      }
    }
    function destructureValCxt(opts) {
      return (0, codegen_1._)`{${names_1.default.instancePath}="", ${names_1.default.parentData}, ${names_1.default.parentDataProperty}, ${names_1.default.rootData}=${names_1.default.data}${opts.dynamicRef ? (0, codegen_1._)`, ${names_1.default.dynamicAnchors}={}` : codegen_1.nil}}={}`;
    }
    function destructureValCxtES5(gen, opts) {
      gen.if(names_1.default.valCxt, () => {
        gen.var(names_1.default.instancePath, (0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.instancePath}`);
        gen.var(names_1.default.parentData, (0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.parentData}`);
        gen.var(names_1.default.parentDataProperty, (0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.parentDataProperty}`);
        gen.var(names_1.default.rootData, (0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.rootData}`);
        if (opts.dynamicRef)
          gen.var(names_1.default.dynamicAnchors, (0, codegen_1._)`${names_1.default.valCxt}.${names_1.default.dynamicAnchors}`);
      }, () => {
        gen.var(names_1.default.instancePath, (0, codegen_1._)`""`);
        gen.var(names_1.default.parentData, (0, codegen_1._)`undefined`);
        gen.var(names_1.default.parentDataProperty, (0, codegen_1._)`undefined`);
        gen.var(names_1.default.rootData, names_1.default.data);
        if (opts.dynamicRef)
          gen.var(names_1.default.dynamicAnchors, (0, codegen_1._)`{}`);
      });
    }
    function topSchemaObjCode(it) {
      const { schema, opts, gen } = it;
      validateFunction(it, () => {
        if (opts.$comment && schema.$comment)
          commentKeyword(it);
        checkNoDefault(it);
        gen.let(names_1.default.vErrors, null);
        gen.let(names_1.default.errors, 0);
        if (opts.unevaluated)
          resetEvaluated(it);
        typeAndKeywords(it);
        returnResults(it);
      });
      return;
    }
    function resetEvaluated(it) {
      const { gen, validateName } = it;
      it.evaluated = gen.const("evaluated", (0, codegen_1._)`${validateName}.evaluated`);
      gen.if((0, codegen_1._)`${it.evaluated}.dynamicProps`, () => gen.assign((0, codegen_1._)`${it.evaluated}.props`, (0, codegen_1._)`undefined`));
      gen.if((0, codegen_1._)`${it.evaluated}.dynamicItems`, () => gen.assign((0, codegen_1._)`${it.evaluated}.items`, (0, codegen_1._)`undefined`));
    }
    function funcSourceUrl(schema, opts) {
      const schId = typeof schema == "object" && schema[opts.schemaId];
      return schId && (opts.code.source || opts.code.process) ? (0, codegen_1._)`/*# sourceURL=${schId} */` : codegen_1.nil;
    }
    function subschemaCode(it, valid) {
      if (isSchemaObj(it)) {
        checkKeywords(it);
        if (schemaCxtHasRules(it)) {
          subSchemaObjCode(it, valid);
          return;
        }
      }
      (0, boolSchema_1.boolOrEmptySchema)(it, valid);
    }
    function schemaCxtHasRules({ schema, self }) {
      if (typeof schema == "boolean")
        return !schema;
      for (const key in schema)
        if (self.RULES.all[key])
          return true;
      return false;
    }
    function isSchemaObj(it) {
      return typeof it.schema != "boolean";
    }
    function subSchemaObjCode(it, valid) {
      const { schema, gen, opts } = it;
      if (opts.$comment && schema.$comment)
        commentKeyword(it);
      updateContext(it);
      checkAsyncSchema(it);
      const errsCount = gen.const("_errs", names_1.default.errors);
      typeAndKeywords(it, errsCount);
      gen.var(valid, (0, codegen_1._)`${errsCount} === ${names_1.default.errors}`);
    }
    function checkKeywords(it) {
      (0, util_1.checkUnknownRules)(it);
      checkRefsAndKeywords(it);
    }
    function typeAndKeywords(it, errsCount) {
      if (it.opts.jtd)
        return schemaKeywords(it, [], false, errsCount);
      const types = (0, dataType_1.getSchemaTypes)(it.schema);
      const checkedTypes = (0, dataType_1.coerceAndCheckDataType)(it, types);
      schemaKeywords(it, types, !checkedTypes, errsCount);
    }
    function checkRefsAndKeywords(it) {
      const { schema, errSchemaPath, opts, self } = it;
      if (schema.$ref && opts.ignoreKeywordsWithRef && (0, util_1.schemaHasRulesButRef)(schema, self.RULES)) {
        self.logger.warn(`$ref: keywords ignored in schema at path "${errSchemaPath}"`);
      }
    }
    function checkNoDefault(it) {
      const { schema, opts } = it;
      if (schema.default !== void 0 && opts.useDefaults && opts.strictSchema) {
        (0, util_1.checkStrictMode)(it, "default is ignored in the schema root");
      }
    }
    function updateContext(it) {
      const schId = it.schema[it.opts.schemaId];
      if (schId)
        it.baseId = (0, resolve_1.resolveUrl)(it.opts.uriResolver, it.baseId, schId);
    }
    function checkAsyncSchema(it) {
      if (it.schema.$async && !it.schemaEnv.$async)
        throw new Error("async schema in sync schema");
    }
    function commentKeyword({ gen, schemaEnv, schema, errSchemaPath, opts }) {
      const msg = schema.$comment;
      if (opts.$comment === true) {
        gen.code((0, codegen_1._)`${names_1.default.self}.logger.log(${msg})`);
      } else if (typeof opts.$comment == "function") {
        const schemaPath = (0, codegen_1.str)`${errSchemaPath}/$comment`;
        const rootName = gen.scopeValue("root", { ref: schemaEnv.root });
        gen.code((0, codegen_1._)`${names_1.default.self}.opts.$comment(${msg}, ${schemaPath}, ${rootName}.schema)`);
      }
    }
    function returnResults(it) {
      const { gen, schemaEnv, validateName, ValidationError, opts } = it;
      if (schemaEnv.$async) {
        gen.if((0, codegen_1._)`${names_1.default.errors} === 0`, () => gen.return(names_1.default.data), () => gen.throw((0, codegen_1._)`new ${ValidationError}(${names_1.default.vErrors})`));
      } else {
        gen.assign((0, codegen_1._)`${validateName}.errors`, names_1.default.vErrors);
        if (opts.unevaluated)
          assignEvaluated(it);
        gen.return((0, codegen_1._)`${names_1.default.errors} === 0`);
      }
    }
    function assignEvaluated({ gen, evaluated, props, items }) {
      if (props instanceof codegen_1.Name)
        gen.assign((0, codegen_1._)`${evaluated}.props`, props);
      if (items instanceof codegen_1.Name)
        gen.assign((0, codegen_1._)`${evaluated}.items`, items);
    }
    function schemaKeywords(it, types, typeErrors, errsCount) {
      const { gen, schema, data, allErrors, opts, self } = it;
      const { RULES } = self;
      if (schema.$ref && (opts.ignoreKeywordsWithRef || !(0, util_1.schemaHasRulesButRef)(schema, RULES))) {
        gen.block(() => keywordCode(it, "$ref", RULES.all.$ref.definition));
        return;
      }
      if (!opts.jtd)
        checkStrictTypes(it, types);
      gen.block(() => {
        for (const group of RULES.rules)
          groupKeywords(group);
        groupKeywords(RULES.post);
      });
      function groupKeywords(group) {
        if (!(0, applicability_1.shouldUseGroup)(schema, group))
          return;
        if (group.type) {
          gen.if((0, dataType_2.checkDataType)(group.type, data, opts.strictNumbers));
          iterateKeywords(it, group);
          if (types.length === 1 && types[0] === group.type && typeErrors) {
            gen.else();
            (0, dataType_2.reportTypeError)(it);
          }
          gen.endIf();
        } else {
          iterateKeywords(it, group);
        }
        if (!allErrors)
          gen.if((0, codegen_1._)`${names_1.default.errors} === ${errsCount || 0}`);
      }
    }
    function iterateKeywords(it, group) {
      const { gen, schema, opts: { useDefaults } } = it;
      if (useDefaults)
        (0, defaults_1.assignDefaults)(it, group.type);
      gen.block(() => {
        for (const rule of group.rules) {
          if ((0, applicability_1.shouldUseRule)(schema, rule)) {
            keywordCode(it, rule.keyword, rule.definition, group.type);
          }
        }
      });
    }
    function checkStrictTypes(it, types) {
      if (it.schemaEnv.meta || !it.opts.strictTypes)
        return;
      checkContextTypes(it, types);
      if (!it.opts.allowUnionTypes)
        checkMultipleTypes(it, types);
      checkKeywordTypes(it, it.dataTypes);
    }
    function checkContextTypes(it, types) {
      if (!types.length)
        return;
      if (!it.dataTypes.length) {
        it.dataTypes = types;
        return;
      }
      types.forEach((t) => {
        if (!includesType(it.dataTypes, t)) {
          strictTypesError(it, `type "${t}" not allowed by context "${it.dataTypes.join(",")}"`);
        }
      });
      narrowSchemaTypes(it, types);
    }
    function checkMultipleTypes(it, ts) {
      if (ts.length > 1 && !(ts.length === 2 && ts.includes("null"))) {
        strictTypesError(it, "use allowUnionTypes to allow union type keyword");
      }
    }
    function checkKeywordTypes(it, ts) {
      const rules = it.self.RULES.all;
      for (const keyword in rules) {
        const rule = rules[keyword];
        if (typeof rule == "object" && (0, applicability_1.shouldUseRule)(it.schema, rule)) {
          const { type } = rule.definition;
          if (type.length && !type.some((t) => hasApplicableType(ts, t))) {
            strictTypesError(it, `missing type "${type.join(",")}" for keyword "${keyword}"`);
          }
        }
      }
    }
    function hasApplicableType(schTs, kwdT) {
      return schTs.includes(kwdT) || kwdT === "number" && schTs.includes("integer");
    }
    function includesType(ts, t) {
      return ts.includes(t) || t === "integer" && ts.includes("number");
    }
    function narrowSchemaTypes(it, withTypes) {
      const ts = [];
      for (const t of it.dataTypes) {
        if (includesType(withTypes, t))
          ts.push(t);
        else if (withTypes.includes("integer") && t === "number")
          ts.push("integer");
      }
      it.dataTypes = ts;
    }
    function strictTypesError(it, msg) {
      const schemaPath = it.schemaEnv.baseId + it.errSchemaPath;
      msg += ` at "${schemaPath}" (strictTypes)`;
      (0, util_1.checkStrictMode)(it, msg, it.opts.strictTypes);
    }
    var KeywordCxt = class {
      constructor(it, def, keyword) {
        (0, keyword_1.validateKeywordUsage)(it, def, keyword);
        this.gen = it.gen;
        this.allErrors = it.allErrors;
        this.keyword = keyword;
        this.data = it.data;
        this.schema = it.schema[keyword];
        this.$data = def.$data && it.opts.$data && this.schema && this.schema.$data;
        this.schemaValue = (0, util_1.schemaRefOrVal)(it, this.schema, keyword, this.$data);
        this.schemaType = def.schemaType;
        this.parentSchema = it.schema;
        this.params = {};
        this.it = it;
        this.def = def;
        if (this.$data) {
          this.schemaCode = it.gen.const("vSchema", getData(this.$data, it));
        } else {
          this.schemaCode = this.schemaValue;
          if (!(0, keyword_1.validSchemaType)(this.schema, def.schemaType, def.allowUndefined)) {
            throw new Error(`${keyword} value must be ${JSON.stringify(def.schemaType)}`);
          }
        }
        if ("code" in def ? def.trackErrors : def.errors !== false) {
          this.errsCount = it.gen.const("_errs", names_1.default.errors);
        }
      }
      result(condition, successAction, failAction) {
        this.failResult((0, codegen_1.not)(condition), successAction, failAction);
      }
      failResult(condition, successAction, failAction) {
        this.gen.if(condition);
        if (failAction)
          failAction();
        else
          this.error();
        if (successAction) {
          this.gen.else();
          successAction();
          if (this.allErrors)
            this.gen.endIf();
        } else {
          if (this.allErrors)
            this.gen.endIf();
          else
            this.gen.else();
        }
      }
      pass(condition, failAction) {
        this.failResult((0, codegen_1.not)(condition), void 0, failAction);
      }
      fail(condition) {
        if (condition === void 0) {
          this.error();
          if (!this.allErrors)
            this.gen.if(false);
          return;
        }
        this.gen.if(condition);
        this.error();
        if (this.allErrors)
          this.gen.endIf();
        else
          this.gen.else();
      }
      fail$data(condition) {
        if (!this.$data)
          return this.fail(condition);
        const { schemaCode } = this;
        this.fail((0, codegen_1._)`${schemaCode} !== undefined && (${(0, codegen_1.or)(this.invalid$data(), condition)})`);
      }
      error(append, errorParams, errorPaths) {
        if (errorParams) {
          this.setParams(errorParams);
          this._error(append, errorPaths);
          this.setParams({});
          return;
        }
        this._error(append, errorPaths);
      }
      _error(append, errorPaths) {
        ;
        (append ? errors_1.reportExtraError : errors_1.reportError)(this, this.def.error, errorPaths);
      }
      $dataError() {
        (0, errors_1.reportError)(this, this.def.$dataError || errors_1.keyword$DataError);
      }
      reset() {
        if (this.errsCount === void 0)
          throw new Error('add "trackErrors" to keyword definition');
        (0, errors_1.resetErrorsCount)(this.gen, this.errsCount);
      }
      ok(cond) {
        if (!this.allErrors)
          this.gen.if(cond);
      }
      setParams(obj, assign) {
        if (assign)
          Object.assign(this.params, obj);
        else
          this.params = obj;
      }
      block$data(valid, codeBlock, $dataValid = codegen_1.nil) {
        this.gen.block(() => {
          this.check$data(valid, $dataValid);
          codeBlock();
        });
      }
      check$data(valid = codegen_1.nil, $dataValid = codegen_1.nil) {
        if (!this.$data)
          return;
        const { gen, schemaCode, schemaType, def } = this;
        gen.if((0, codegen_1.or)((0, codegen_1._)`${schemaCode} === undefined`, $dataValid));
        if (valid !== codegen_1.nil)
          gen.assign(valid, true);
        if (schemaType.length || def.validateSchema) {
          gen.elseIf(this.invalid$data());
          this.$dataError();
          if (valid !== codegen_1.nil)
            gen.assign(valid, false);
        }
        gen.else();
      }
      invalid$data() {
        const { gen, schemaCode, schemaType, def, it } = this;
        return (0, codegen_1.or)(wrong$DataType(), invalid$DataSchema());
        function wrong$DataType() {
          if (schemaType.length) {
            if (!(schemaCode instanceof codegen_1.Name))
              throw new Error("ajv implementation error");
            const st = Array.isArray(schemaType) ? schemaType : [schemaType];
            return (0, codegen_1._)`${(0, dataType_2.checkDataTypes)(st, schemaCode, it.opts.strictNumbers, dataType_2.DataType.Wrong)}`;
          }
          return codegen_1.nil;
        }
        function invalid$DataSchema() {
          if (def.validateSchema) {
            const validateSchemaRef = gen.scopeValue("validate$data", { ref: def.validateSchema });
            return (0, codegen_1._)`!${validateSchemaRef}(${schemaCode})`;
          }
          return codegen_1.nil;
        }
      }
      subschema(appl, valid) {
        const subschema = (0, subschema_1.getSubschema)(this.it, appl);
        (0, subschema_1.extendSubschemaData)(subschema, this.it, appl);
        (0, subschema_1.extendSubschemaMode)(subschema, appl);
        const nextContext = { ...this.it, ...subschema, items: void 0, props: void 0 };
        subschemaCode(nextContext, valid);
        return nextContext;
      }
      mergeEvaluated(schemaCxt, toName) {
        const { it, gen } = this;
        if (!it.opts.unevaluated)
          return;
        if (it.props !== true && schemaCxt.props !== void 0) {
          it.props = util_1.mergeEvaluated.props(gen, schemaCxt.props, it.props, toName);
        }
        if (it.items !== true && schemaCxt.items !== void 0) {
          it.items = util_1.mergeEvaluated.items(gen, schemaCxt.items, it.items, toName);
        }
      }
      mergeValidEvaluated(schemaCxt, valid) {
        const { it, gen } = this;
        if (it.opts.unevaluated && (it.props !== true || it.items !== true)) {
          gen.if(valid, () => this.mergeEvaluated(schemaCxt, codegen_1.Name));
          return true;
        }
      }
    };
    exports.KeywordCxt = KeywordCxt;
    function keywordCode(it, keyword, def, ruleType) {
      const cxt = new KeywordCxt(it, def, keyword);
      if ("code" in def) {
        def.code(cxt, ruleType);
      } else if (cxt.$data && def.validate) {
        (0, keyword_1.funcKeywordCode)(cxt, def);
      } else if ("macro" in def) {
        (0, keyword_1.macroKeywordCode)(cxt, def);
      } else if (def.compile || def.validate) {
        (0, keyword_1.funcKeywordCode)(cxt, def);
      }
    }
    var JSON_POINTER = /^\/(?:[^~]|~0|~1)*$/;
    var RELATIVE_JSON_POINTER = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;
    function getData($data, { dataLevel, dataNames, dataPathArr }) {
      let jsonPointer;
      let data;
      if ($data === "")
        return names_1.default.rootData;
      if ($data[0] === "/") {
        if (!JSON_POINTER.test($data))
          throw new Error(`Invalid JSON-pointer: ${$data}`);
        jsonPointer = $data;
        data = names_1.default.rootData;
      } else {
        const matches = RELATIVE_JSON_POINTER.exec($data);
        if (!matches)
          throw new Error(`Invalid JSON-pointer: ${$data}`);
        const up = +matches[1];
        jsonPointer = matches[2];
        if (jsonPointer === "#") {
          if (up >= dataLevel)
            throw new Error(errorMsg("property/index", up));
          return dataPathArr[dataLevel - up];
        }
        if (up > dataLevel)
          throw new Error(errorMsg("data", up));
        data = dataNames[dataLevel - up];
        if (!jsonPointer)
          return data;
      }
      let expr = data;
      const segments = jsonPointer.split("/");
      for (const segment of segments) {
        if (segment) {
          data = (0, codegen_1._)`${data}${(0, codegen_1.getProperty)((0, util_1.unescapeJsonPointer)(segment))}`;
          expr = (0, codegen_1._)`${expr} && ${data}`;
        }
      }
      return expr;
      function errorMsg(pointerType, up) {
        return `Cannot access ${pointerType} ${up} levels up, current level is ${dataLevel}`;
      }
    }
    exports.getData = getData;
  }
});

// node_modules/ajv/dist/runtime/validation_error.js
var require_validation_error = __commonJS({
  "node_modules/ajv/dist/runtime/validation_error.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var ValidationError = class extends Error {
      constructor(errors) {
        super("validation failed");
        this.errors = errors;
        this.ajv = this.validation = true;
      }
    };
    exports.default = ValidationError;
  }
});

// node_modules/ajv/dist/compile/ref_error.js
var require_ref_error = __commonJS({
  "node_modules/ajv/dist/compile/ref_error.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var resolve_1 = require_resolve();
    var MissingRefError = class extends Error {
      constructor(resolver, baseId, ref, msg) {
        super(msg || `can't resolve reference ${ref} from id ${baseId}`);
        this.missingRef = (0, resolve_1.resolveUrl)(resolver, baseId, ref);
        this.missingSchema = (0, resolve_1.normalizeId)((0, resolve_1.getFullPath)(resolver, this.missingRef));
      }
    };
    exports.default = MissingRefError;
  }
});

// node_modules/ajv/dist/compile/index.js
var require_compile = __commonJS({
  "node_modules/ajv/dist/compile/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.resolveSchema = exports.getCompilingSchema = exports.resolveRef = exports.compileSchema = exports.SchemaEnv = void 0;
    var codegen_1 = require_codegen();
    var validation_error_1 = require_validation_error();
    var names_1 = require_names();
    var resolve_1 = require_resolve();
    var util_1 = require_util();
    var validate_1 = require_validate();
    var SchemaEnv = class {
      constructor(env) {
        var _a;
        this.refs = {};
        this.dynamicAnchors = {};
        let schema;
        if (typeof env.schema == "object")
          schema = env.schema;
        this.schema = env.schema;
        this.schemaId = env.schemaId;
        this.root = env.root || this;
        this.baseId = (_a = env.baseId) !== null && _a !== void 0 ? _a : (0, resolve_1.normalizeId)(schema === null || schema === void 0 ? void 0 : schema[env.schemaId || "$id"]);
        this.schemaPath = env.schemaPath;
        this.localRefs = env.localRefs;
        this.meta = env.meta;
        this.$async = schema === null || schema === void 0 ? void 0 : schema.$async;
        this.refs = {};
      }
    };
    exports.SchemaEnv = SchemaEnv;
    function compileSchema(sch) {
      const _sch = getCompilingSchema.call(this, sch);
      if (_sch)
        return _sch;
      const rootId = (0, resolve_1.getFullPath)(this.opts.uriResolver, sch.root.baseId);
      const { es5, lines } = this.opts.code;
      const { ownProperties } = this.opts;
      const gen = new codegen_1.CodeGen(this.scope, { es5, lines, ownProperties });
      let _ValidationError;
      if (sch.$async) {
        _ValidationError = gen.scopeValue("Error", {
          ref: validation_error_1.default,
          code: (0, codegen_1._)`require("ajv/dist/runtime/validation_error").default`
        });
      }
      const validateName = gen.scopeName("validate");
      sch.validateName = validateName;
      const schemaCxt = {
        gen,
        allErrors: this.opts.allErrors,
        data: names_1.default.data,
        parentData: names_1.default.parentData,
        parentDataProperty: names_1.default.parentDataProperty,
        dataNames: [names_1.default.data],
        dataPathArr: [codegen_1.nil],
        // TODO can its length be used as dataLevel if nil is removed?
        dataLevel: 0,
        dataTypes: [],
        definedProperties: /* @__PURE__ */ new Set(),
        topSchemaRef: gen.scopeValue("schema", this.opts.code.source === true ? { ref: sch.schema, code: (0, codegen_1.stringify)(sch.schema) } : { ref: sch.schema }),
        validateName,
        ValidationError: _ValidationError,
        schema: sch.schema,
        schemaEnv: sch,
        rootId,
        baseId: sch.baseId || rootId,
        schemaPath: codegen_1.nil,
        errSchemaPath: sch.schemaPath || (this.opts.jtd ? "" : "#"),
        errorPath: (0, codegen_1._)`""`,
        opts: this.opts,
        self: this
      };
      let sourceCode;
      try {
        this._compilations.add(sch);
        (0, validate_1.validateFunctionCode)(schemaCxt);
        gen.optimize(this.opts.code.optimize);
        const validateCode = gen.toString();
        sourceCode = `${gen.scopeRefs(names_1.default.scope)}return ${validateCode}`;
        if (this.opts.code.process)
          sourceCode = this.opts.code.process(sourceCode, sch);
        const makeValidate = new Function(`${names_1.default.self}`, `${names_1.default.scope}`, sourceCode);
        const validate = makeValidate(this, this.scope.get());
        this.scope.value(validateName, { ref: validate });
        validate.errors = null;
        validate.schema = sch.schema;
        validate.schemaEnv = sch;
        if (sch.$async)
          validate.$async = true;
        if (this.opts.code.source === true) {
          validate.source = { validateName, validateCode, scopeValues: gen._values };
        }
        if (this.opts.unevaluated) {
          const { props, items } = schemaCxt;
          validate.evaluated = {
            props: props instanceof codegen_1.Name ? void 0 : props,
            items: items instanceof codegen_1.Name ? void 0 : items,
            dynamicProps: props instanceof codegen_1.Name,
            dynamicItems: items instanceof codegen_1.Name
          };
          if (validate.source)
            validate.source.evaluated = (0, codegen_1.stringify)(validate.evaluated);
        }
        sch.validate = validate;
        return sch;
      } catch (e) {
        delete sch.validate;
        delete sch.validateName;
        if (sourceCode)
          this.logger.error("Error compiling schema, function code:", sourceCode);
        throw e;
      } finally {
        this._compilations.delete(sch);
      }
    }
    exports.compileSchema = compileSchema;
    function resolveRef(root, baseId, ref) {
      var _a;
      ref = (0, resolve_1.resolveUrl)(this.opts.uriResolver, baseId, ref);
      const schOrFunc = root.refs[ref];
      if (schOrFunc)
        return schOrFunc;
      let _sch = resolve.call(this, root, ref);
      if (_sch === void 0) {
        const schema = (_a = root.localRefs) === null || _a === void 0 ? void 0 : _a[ref];
        const { schemaId } = this.opts;
        if (schema)
          _sch = new SchemaEnv({ schema, schemaId, root, baseId });
      }
      if (_sch === void 0)
        return;
      return root.refs[ref] = inlineOrCompile.call(this, _sch);
    }
    exports.resolveRef = resolveRef;
    function inlineOrCompile(sch) {
      if ((0, resolve_1.inlineRef)(sch.schema, this.opts.inlineRefs))
        return sch.schema;
      return sch.validate ? sch : compileSchema.call(this, sch);
    }
    function getCompilingSchema(schEnv) {
      for (const sch of this._compilations) {
        if (sameSchemaEnv(sch, schEnv))
          return sch;
      }
    }
    exports.getCompilingSchema = getCompilingSchema;
    function sameSchemaEnv(s1, s2) {
      return s1.schema === s2.schema && s1.root === s2.root && s1.baseId === s2.baseId;
    }
    function resolve(root, ref) {
      let sch;
      while (typeof (sch = this.refs[ref]) == "string")
        ref = sch;
      return sch || this.schemas[ref] || resolveSchema.call(this, root, ref);
    }
    function resolveSchema(root, ref) {
      const p = this.opts.uriResolver.parse(ref);
      const refPath = (0, resolve_1._getFullPath)(this.opts.uriResolver, p);
      let baseId = (0, resolve_1.getFullPath)(this.opts.uriResolver, root.baseId, void 0);
      if (Object.keys(root.schema).length > 0 && refPath === baseId) {
        return getJsonPointer.call(this, p, root);
      }
      const id = (0, resolve_1.normalizeId)(refPath);
      const schOrRef = this.refs[id] || this.schemas[id];
      if (typeof schOrRef == "string") {
        const sch = resolveSchema.call(this, root, schOrRef);
        if (typeof (sch === null || sch === void 0 ? void 0 : sch.schema) !== "object")
          return;
        return getJsonPointer.call(this, p, sch);
      }
      if (typeof (schOrRef === null || schOrRef === void 0 ? void 0 : schOrRef.schema) !== "object")
        return;
      if (!schOrRef.validate)
        compileSchema.call(this, schOrRef);
      if (id === (0, resolve_1.normalizeId)(ref)) {
        const { schema } = schOrRef;
        const { schemaId } = this.opts;
        const schId = schema[schemaId];
        if (schId)
          baseId = (0, resolve_1.resolveUrl)(this.opts.uriResolver, baseId, schId);
        return new SchemaEnv({ schema, schemaId, root, baseId });
      }
      return getJsonPointer.call(this, p, schOrRef);
    }
    exports.resolveSchema = resolveSchema;
    var PREVENT_SCOPE_CHANGE = /* @__PURE__ */ new Set([
      "properties",
      "patternProperties",
      "enum",
      "dependencies",
      "definitions"
    ]);
    function getJsonPointer(parsedRef, { baseId, schema, root }) {
      var _a;
      if (((_a = parsedRef.fragment) === null || _a === void 0 ? void 0 : _a[0]) !== "/")
        return;
      for (const part of parsedRef.fragment.slice(1).split("/")) {
        if (typeof schema === "boolean")
          return;
        const partSchema = schema[(0, util_1.unescapeFragment)(part)];
        if (partSchema === void 0)
          return;
        schema = partSchema;
        const schId = typeof schema === "object" && schema[this.opts.schemaId];
        if (!PREVENT_SCOPE_CHANGE.has(part) && schId) {
          baseId = (0, resolve_1.resolveUrl)(this.opts.uriResolver, baseId, schId);
        }
      }
      let env;
      if (typeof schema != "boolean" && schema.$ref && !(0, util_1.schemaHasRulesButRef)(schema, this.RULES)) {
        const $ref = (0, resolve_1.resolveUrl)(this.opts.uriResolver, baseId, schema.$ref);
        env = resolveSchema.call(this, root, $ref);
      }
      const { schemaId } = this.opts;
      env = env || new SchemaEnv({ schema, schemaId, root, baseId });
      if (env.schema !== env.root.schema)
        return env;
      return void 0;
    }
  }
});

// node_modules/ajv/dist/refs/data.json
var require_data = __commonJS({
  "node_modules/ajv/dist/refs/data.json"(exports, module) {
    module.exports = {
      $id: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#",
      description: "Meta-schema for $data reference (JSON AnySchema extension proposal)",
      type: "object",
      required: ["$data"],
      properties: {
        $data: {
          type: "string",
          anyOf: [{ format: "relative-json-pointer" }, { format: "json-pointer" }]
        }
      },
      additionalProperties: false
    };
  }
});

// node_modules/fast-uri/lib/utils.js
var require_utils = __commonJS({
  "node_modules/fast-uri/lib/utils.js"(exports, module) {
    "use strict";
    var isUUID = RegExp.prototype.test.bind(/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/iu);
    var isIPv4 = RegExp.prototype.test.bind(/^(?:(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)$/u);
    var isPort = RegExp.prototype.test.bind(/^\d*$/u);
    var isHexPair = RegExp.prototype.test.bind(/^[\da-f]{2}$/iu);
    var isUnreserved = RegExp.prototype.test.bind(/^[\da-z\-._~]$/iu);
    var isPathCharacter = RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:@/]$/u);
    var isQueryFragmentCharacter = RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:@/?]$/u);
    var isUserinfoCharacter = RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:]$/u);
    var BYTE_HEX = new Array(256);
    {
      const HEX_DIGITS = "0123456789ABCDEF";
      for (let i = 0; i < 256; i++) {
        BYTE_HEX[i] = "%" + HEX_DIGITS[i >> 4] + HEX_DIGITS[i & 15];
      }
    }
    function percentEncodeNonAscii(cp) {
      if (cp < 2048) {
        return BYTE_HEX[192 | cp >> 6] + BYTE_HEX[128 | cp & 63];
      }
      if (cp < 65536) {
        return BYTE_HEX[224 | cp >> 12] + BYTE_HEX[128 | cp >> 6 & 63] + BYTE_HEX[128 | cp & 63];
      }
      return BYTE_HEX[240 | cp >> 18] + BYTE_HEX[128 | cp >> 12 & 63] + BYTE_HEX[128 | cp >> 6 & 63] + BYTE_HEX[128 | cp & 63];
    }
    function stringArrayToHexStripped(input) {
      let acc = "";
      let code = 0;
      let i = 0;
      for (i = 0; i < input.length; i++) {
        code = input[i].charCodeAt(0);
        if (code === 48) {
          continue;
        }
        if (!(code >= 48 && code <= 57 || code >= 65 && code <= 70 || code >= 97 && code <= 102)) {
          return "";
        }
        acc += input[i];
        break;
      }
      for (i += 1; i < input.length; i++) {
        code = input[i].charCodeAt(0);
        if (!(code >= 48 && code <= 57 || code >= 65 && code <= 70 || code >= 97 && code <= 102)) {
          return "";
        }
        acc += input[i];
      }
      return acc;
    }
    var isHextet = RegExp.prototype.test.bind(/^[\dA-Fa-f]{1,4}$/);
    var isIPvFuture = RegExp.prototype.test.bind(/^[vV][\dA-Fa-f]+\.[A-Za-z\d\-._~!$&'()*+,;=:]+$/);
    var isZoneCharacter = RegExp.prototype.test.bind(/^[A-Za-z\d\-._~]$/);
    var nonSimpleDomain = RegExp.prototype.test.bind(/[^!"$&'()*+,\-.;=_`a-z{}~]/u);
    function isZoneIdentifier(zone) {
      if (zone.length === 0) return false;
      for (let i = 0; i < zone.length; i++) {
        if (isZoneCharacter(zone[i])) continue;
        if (zone[i] === "%" && i + 2 < zone.length && isHexPair(zone.slice(i + 1, i + 3))) {
          i += 2;
          continue;
        }
        return false;
      }
      return true;
    }
    function compressIPv6ZeroRun(hextets) {
      let bestStart = -1;
      let bestLength = 0;
      let runStart = -1;
      let runLength = 0;
      for (let i = 0; i < hextets.length; i++) {
        if (hextets[i] === "0") {
          if (runStart === -1) runStart = i;
          runLength++;
          if (runLength > bestLength) {
            bestLength = runLength;
            bestStart = runStart;
          }
        } else {
          runStart = -1;
          runLength = 0;
        }
      }
      if (bestLength < 2) return hextets.join(":");
      const head = hextets.slice(0, bestStart).join(":");
      const tail = hextets.slice(bestStart + bestLength).join(":");
      return head + "::" + tail;
    }
    function normalizeIPv6Address(input) {
      const compression = input.indexOf("::");
      if (compression !== -1 && input.indexOf("::", compression + 1) !== -1) return void 0;
      const left = compression === -1 ? input.split(":") : input.slice(0, compression).split(":");
      const right = compression === -1 ? [] : input.slice(compression + 2).split(":");
      if (compression !== -1) {
        if (left.length === 1 && left[0] === "") left.length = 0;
        if (right.length === 1 && right[0] === "") right.length = 0;
      }
      const parts = left.concat(right);
      let hextetCount = 0;
      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        if (part === "") return void 0;
        if (part.indexOf(".") !== -1) {
          if (i !== parts.length - 1 || compression !== -1 && right.length === 0 || !isIPv4(part)) return void 0;
          hextetCount += 2;
          continue;
        }
        if (!isHextet(part)) return void 0;
        parts[i] = parseInt(part, 16).toString(16);
        hextetCount++;
      }
      if (compression === -1) {
        if (hextetCount !== 8) return void 0;
        return compressIPv6ZeroRun(parts);
      }
      if (hextetCount >= 8) return void 0;
      const expanded = parts.slice(0, left.length);
      for (let i = hextetCount; i < 8; i++) expanded.push("0");
      for (let i = left.length; i < parts.length; i++) expanded.push(parts[i]);
      return compressIPv6ZeroRun(expanded);
    }
    function normalizeIPv6(host) {
      const bracketed = host[0] === "[" && host[host.length - 1] === "]";
      const hasBracket = host[0] === "[" || host[host.length - 1] === "]";
      if (hasBracket && !bracketed) return { host, isIPV6: false, error: true };
      let input = bracketed ? host.slice(1, -1) : host;
      if (bracketed && isIPvFuture(input)) {
        input = input.toLowerCase();
        return { host: `[${input}]`, escapedHost: input, isIPV6: false, isIPVFuture: true };
      }
      if (findToken(input, ":") < 2) {
        return { host, isIPV6: false, error: bracketed };
      }
      let zoneIdentifier = "";
      const zoneSeparator = input.indexOf("%");
      if (zoneSeparator !== -1) {
        const separatorLength = input.slice(zoneSeparator, zoneSeparator + 3).toLowerCase() === "%25" ? 3 : 1;
        zoneIdentifier = input.slice(zoneSeparator + separatorLength);
        if (!isZoneIdentifier(zoneIdentifier)) return { host, isIPV6: false, error: true };
        input = input.slice(0, zoneSeparator);
      }
      const address = normalizeIPv6Address(input);
      if (address === void 0) return { host, isIPV6: false, error: true };
      return {
        host: address + (zoneIdentifier ? "%" + zoneIdentifier : ""),
        escapedHost: address + (zoneIdentifier ? "%25" + zoneIdentifier : ""),
        isIPV6: true
      };
    }
    function findToken(str, token) {
      let ind = 0;
      for (let i = 0; i < str.length; i++) {
        if (str[i] === token) ind++;
      }
      return ind;
    }
    function removeDotSegments(path7) {
      let input = path7;
      const output = [];
      let nextSlash = -1;
      let len = 0;
      while (len = input.length) {
        if (len === 1) {
          if (input === ".") {
            break;
          } else if (input === "/") {
            output.push("/");
            break;
          } else {
            output.push(input);
            break;
          }
        } else if (len === 2) {
          if (input[0] === ".") {
            if (input[1] === ".") {
              break;
            } else if (input[1] === "/") {
              input = input.slice(2);
              continue;
            }
          } else if (input[0] === "/") {
            if (input[1] === "." || input[1] === "/") {
              output.push("/");
              break;
            }
          }
        } else if (len === 3) {
          if (input === "/..") {
            if (output.length !== 0) {
              output.pop();
            }
            output.push("/");
            break;
          }
        }
        if (input[0] === ".") {
          if (input[1] === ".") {
            if (input[2] === "/") {
              input = input.slice(3);
              continue;
            }
          } else if (input[1] === "/") {
            input = input.slice(2);
            continue;
          }
        } else if (input[0] === "/") {
          if (input[1] === ".") {
            if (input[2] === "/") {
              input = input.slice(2);
              continue;
            } else if (input[2] === ".") {
              if (input[3] === "/") {
                input = input.slice(3);
                if (output.length !== 0) {
                  output.pop();
                }
                continue;
              }
            }
          }
        }
        if ((nextSlash = input.indexOf("/", 1)) === -1) {
          output.push(input);
          break;
        } else {
          output.push(input.slice(0, nextSlash));
          input = input.slice(nextSlash);
        }
      }
      return output.join("");
    }
    var HOST_DELIMS = { "@": "%40", "/": "%2F", "?": "%3F", "#": "%23", ":": "%3A" };
    var HOST_DELIM_RE = /[@/?#:]/g;
    var HOST_DELIM_NO_COLON_RE = /[@/?#]/g;
    function reescapeHostDelimiters(host, isIP) {
      const re = isIP ? HOST_DELIM_NO_COLON_RE : HOST_DELIM_RE;
      re.lastIndex = 0;
      return host.replace(re, (ch) => HOST_DELIMS[ch]);
    }
    function normalizePercentEncoding(input, decodeUnreserved = false) {
      if (input.indexOf("%") === -1) {
        return input;
      }
      let output = "";
      for (let i = 0; i < input.length; i++) {
        if (input[i] === "%" && i + 2 < input.length) {
          const hex = input.slice(i + 1, i + 3);
          if (isHexPair(hex)) {
            const normalizedHex = hex.toUpperCase();
            const decoded = String.fromCharCode(parseInt(normalizedHex, 16));
            if (decodeUnreserved && isUnreserved(decoded)) {
              output += decoded;
            } else {
              output += "%" + normalizedHex;
            }
            i += 2;
            continue;
          }
        }
        output += input[i];
      }
      return output;
    }
    function normalizePathEncoding(input) {
      let output = "";
      for (let i = 0; i < input.length; i++) {
        const ch = input[i];
        if (ch === "%" && i + 2 < input.length) {
          const hex = input.slice(i + 1, i + 3);
          if (isHexPair(hex)) {
            const normalizedHex = hex.toUpperCase();
            const decoded = String.fromCharCode(parseInt(normalizedHex, 16));
            if (decoded !== "." && isUnreserved(decoded)) {
              output += decoded;
            } else {
              output += "%" + normalizedHex;
            }
            i += 2;
            continue;
          }
        }
        if (isPathCharacter(ch)) {
          output += ch;
        } else {
          const code = input.charCodeAt(i);
          if (code < 128) {
            output += isEscapeSafe(code) ? ch : BYTE_HEX[code];
          } else if (code < 55296 || code > 57343) {
            output += percentEncodeNonAscii(code);
          } else if (code <= 56319 && i + 1 < input.length) {
            const low = input.charCodeAt(i + 1);
            if (low >= 56320 && low <= 57343) {
              output += percentEncodeNonAscii(65536 + (code - 55296 << 10) + (low - 56320));
              i++;
            } else {
              output += percentEncodeNonAscii(65533);
            }
          } else {
            output += percentEncodeNonAscii(65533);
          }
        }
      }
      return output;
    }
    function serializePathEncoding(input, pathNoScheme = false) {
      let output = "";
      let firstSegment = pathNoScheme && input[0] !== "/";
      for (let i = 0; i < input.length; i++) {
        const ch = input[i];
        if (ch === "%" && i + 2 < input.length) {
          const hex = input.slice(i + 1, i + 3);
          if (isHexPair(hex)) {
            output += "%" + hex.toUpperCase();
            i += 2;
            continue;
          }
        }
        if (ch === "/") {
          firstSegment = false;
        }
        if (isPathCharacter(ch) && (ch !== ":" || !firstSegment)) {
          output += ch;
        } else {
          const code = input.charCodeAt(i);
          if (code < 128) {
            output += BYTE_HEX[code];
          } else if (code < 55296 || code > 57343) {
            output += percentEncodeNonAscii(code);
          } else if (code <= 56319 && i + 1 < input.length) {
            const low = input.charCodeAt(i + 1);
            if (low >= 56320 && low <= 57343) {
              output += percentEncodeNonAscii(65536 + (code - 55296 << 10) + (low - 56320));
              i++;
            } else {
              output += percentEncodeNonAscii(65533);
            }
          } else {
            output += percentEncodeNonAscii(65533);
          }
        }
      }
      return output;
    }
    function encodeComponent(input, isAllowed) {
      let output = "";
      for (let i = 0; i < input.length; i++) {
        const ch = input[i];
        if (ch === "%" && i + 2 < input.length) {
          const hex = input.slice(i + 1, i + 3);
          if (isHexPair(hex)) {
            output += "%" + hex.toUpperCase();
            i += 2;
            continue;
          }
        }
        if (isAllowed(ch)) {
          output += ch;
        } else {
          const code = input.charCodeAt(i);
          if (code < 128) {
            output += BYTE_HEX[code];
          } else if (code < 55296 || code > 57343) {
            output += percentEncodeNonAscii(code);
          } else if (code <= 56319 && i + 1 < input.length) {
            const low = input.charCodeAt(i + 1);
            if (low >= 56320 && low <= 57343) {
              output += percentEncodeNonAscii(65536 + (code - 55296 << 10) + (low - 56320));
              i++;
            } else {
              output += percentEncodeNonAscii(65533);
            }
          } else {
            output += percentEncodeNonAscii(65533);
          }
        }
      }
      return output;
    }
    function encodeUserinfo(input) {
      return encodeComponent(input, isUserinfoCharacter);
    }
    function encodeQuery(input) {
      return encodeComponent(input, isQueryFragmentCharacter);
    }
    function encodeFragment(input) {
      return encodeComponent(input, isQueryFragmentCharacter);
    }
    function isEscapeSafe(cp) {
      return cp >= 48 && cp <= 57 || cp >= 65 && cp <= 90 || cp >= 97 && cp <= 122 || cp === 42 || cp === 43 || cp === 45 || cp === 46 || cp === 47 || cp === 64 || cp === 95;
    }
    function normalizeQueryFragmentEncoding(input) {
      let output = "";
      for (let i = 0; i < input.length; i++) {
        const ch = input[i];
        if (ch === "%" && i + 2 < input.length) {
          const hex = input.slice(i + 1, i + 3);
          if (isHexPair(hex)) {
            const normalizedHex = hex.toUpperCase();
            const decoded = String.fromCharCode(parseInt(normalizedHex, 16));
            if (isUnreserved(decoded)) {
              output += decoded;
            } else {
              output += "%" + normalizedHex;
            }
            i += 2;
            continue;
          }
        }
        if (isQueryFragmentCharacter(ch)) {
          output += ch;
        } else {
          const code = input.charCodeAt(i);
          if (code < 128) {
            output += isEscapeSafe(code) ? ch : BYTE_HEX[code];
          } else if (code < 55296 || code > 57343) {
            output += percentEncodeNonAscii(code);
          } else if (code <= 56319 && i + 1 < input.length) {
            const low = input.charCodeAt(i + 1);
            if (low >= 56320 && low <= 57343) {
              output += percentEncodeNonAscii(65536 + (code - 55296 << 10) + (low - 56320));
              i++;
            } else {
              output += percentEncodeNonAscii(65533);
            }
          } else {
            output += percentEncodeNonAscii(65533);
          }
        }
      }
      return output;
    }
    function escapePreservingEscapes(input) {
      let output = "";
      for (let i = 0; i < input.length; i++) {
        if (input[i] === "%" && i + 2 < input.length) {
          const hex = input.slice(i + 1, i + 3);
          if (isHexPair(hex)) {
            output += "%" + hex.toUpperCase();
            i += 2;
            continue;
          }
        }
        output += escape(input[i]);
      }
      return output;
    }
    function recomposeAuthority(component) {
      const uriTokens = [];
      if (component.userinfo !== void 0) {
        uriTokens.push(encodeUserinfo(component.userinfo));
        uriTokens.push("@");
      }
      if (component.host !== void 0) {
        let host = component.host;
        if (!isIPv4(host)) {
          let ipV6res = normalizeIPv6(host);
          if (ipV6res.isIPV6 !== true && ipV6res.isIPVFuture !== true) {
            host = normalizePercentEncoding(host, true);
            ipV6res = normalizeIPv6(host);
          }
          if (ipV6res.isIPV6 === true || ipV6res.isIPVFuture === true) {
            host = `[${ipV6res.escapedHost}]`;
          } else {
            host = reescapeHostDelimiters(host, false);
          }
        }
        uriTokens.push(host);
      }
      if (typeof component.port === "number" || typeof component.port === "string") {
        const port = String(component.port);
        if (!isPort(port)) {
          throw new TypeError("URI port is malformed.");
        }
        uriTokens.push(":");
        uriTokens.push(port);
      }
      return uriTokens.length ? uriTokens.join("") : void 0;
    }
    module.exports = {
      nonSimpleDomain,
      recomposeAuthority,
      reescapeHostDelimiters,
      normalizePercentEncoding,
      normalizePathEncoding,
      serializePathEncoding,
      normalizeQueryFragmentEncoding,
      encodeUserinfo,
      encodeQuery,
      encodeFragment,
      escapePreservingEscapes,
      removeDotSegments,
      isIPv4,
      isUUID,
      normalizeIPv6,
      stringArrayToHexStripped
    };
  }
});

// node_modules/fast-uri/lib/schemes.js
var require_schemes = __commonJS({
  "node_modules/fast-uri/lib/schemes.js"(exports, module) {
    "use strict";
    var { isUUID } = require_utils();
    var URN_REG = /^([\da-z][\d\-a-z]{0,31}):((?:[\w!$'()*+,\-./:;=@]|%[\da-f]{2})+)$/iu;
    var supportedSchemeNames = (
      /** @type {const} */
      [
        "http",
        "https",
        "ws",
        "wss",
        "urn",
        "urn:uuid"
      ]
    );
    function isValidSchemeName(name) {
      return supportedSchemeNames.indexOf(
        /** @type {*} */
        name
      ) !== -1;
    }
    function wsIsSecure(wsComponent) {
      if (wsComponent.secure === true) {
        return true;
      } else if (wsComponent.secure === false) {
        return false;
      } else if (wsComponent.scheme) {
        return wsComponent.scheme.length === 3 && (wsComponent.scheme[0] === "w" || wsComponent.scheme[0] === "W") && (wsComponent.scheme[1] === "s" || wsComponent.scheme[1] === "S") && (wsComponent.scheme[2] === "s" || wsComponent.scheme[2] === "S");
      } else {
        return false;
      }
    }
    function httpParse(component) {
      if (!component.host) {
        component.error = component.error || "HTTP URIs must have a host.";
      }
      return component;
    }
    function httpSerialize(component) {
      const secure = String(component.scheme).toLowerCase() === "https";
      if (component.port === (secure ? 443 : 80) || component.port === "") {
        component.port = void 0;
      }
      if (!component.path) {
        component.path = "/";
      }
      return component;
    }
    function wsParse(wsComponent) {
      wsComponent.secure = wsIsSecure(wsComponent);
      wsComponent.resourceName = (wsComponent.path || "/") + (wsComponent.query ? "?" + wsComponent.query : "");
      wsComponent.path = void 0;
      wsComponent.query = void 0;
      return wsComponent;
    }
    function wsSerialize(wsComponent) {
      if (wsComponent.port === (wsIsSecure(wsComponent) ? 443 : 80) || wsComponent.port === "") {
        wsComponent.port = void 0;
      }
      if (typeof wsComponent.secure === "boolean") {
        wsComponent.scheme = wsComponent.secure ? "wss" : "ws";
        wsComponent.secure = void 0;
      }
      if (wsComponent.resourceName) {
        const queryIndex = wsComponent.resourceName.indexOf("?");
        const path7 = queryIndex === -1 ? wsComponent.resourceName : wsComponent.resourceName.slice(0, queryIndex);
        wsComponent.path = path7 && path7 !== "/" ? path7 : void 0;
        wsComponent.query = queryIndex === -1 ? void 0 : wsComponent.resourceName.slice(queryIndex + 1);
        wsComponent.resourceName = void 0;
      }
      wsComponent.fragment = void 0;
      return wsComponent;
    }
    function urnParse(urnComponent, options2) {
      if (!urnComponent.path) {
        urnComponent.error = "URN can not be parsed";
        return urnComponent;
      }
      const matches = urnComponent.path.match(URN_REG);
      if (matches && matches[0] === urnComponent.path) {
        const scheme = options2.scheme || urnComponent.scheme || "urn";
        urnComponent.nid = matches[1].toLowerCase();
        urnComponent.nss = matches[2];
        const urnScheme = `${scheme}:${options2.nid || urnComponent.nid}`;
        const schemeHandler = getSchemeHandler(urnScheme);
        urnComponent.path = void 0;
        if (schemeHandler) {
          urnComponent = schemeHandler.parse(urnComponent, options2);
        }
      } else {
        urnComponent.error = urnComponent.error || "URN can not be parsed.";
      }
      return urnComponent;
    }
    function urnSerialize(urnComponent, options2) {
      if (urnComponent.nid === void 0) {
        throw new Error("URN without nid cannot be serialized");
      }
      const scheme = options2.scheme || urnComponent.scheme || "urn";
      const nid = urnComponent.nid.toLowerCase();
      const urnScheme = `${scheme}:${options2.nid || nid}`;
      const schemeHandler = getSchemeHandler(urnScheme);
      if (schemeHandler) {
        urnComponent = schemeHandler.serialize(urnComponent, options2);
      }
      const uriComponent = urnComponent;
      const nss = urnComponent.nss;
      uriComponent.path = `${nid || options2.nid}:${nss}`;
      options2.skipEscape = true;
      return uriComponent;
    }
    function urnuuidParse(urnComponent, options2) {
      const uuidComponent = urnComponent;
      uuidComponent.uuid = uuidComponent.nss;
      uuidComponent.nss = void 0;
      if (!options2.tolerant && (!uuidComponent.uuid || !isUUID(uuidComponent.uuid))) {
        uuidComponent.error = uuidComponent.error || "UUID is not valid.";
      }
      return uuidComponent;
    }
    function urnuuidSerialize(uuidComponent) {
      const urnComponent = uuidComponent;
      urnComponent.nss = (uuidComponent.uuid || "").toLowerCase();
      return urnComponent;
    }
    var http = (
      /** @type {SchemeHandler} */
      {
        scheme: "http",
        domainHost: true,
        parse: httpParse,
        serialize: httpSerialize
      }
    );
    var https = (
      /** @type {SchemeHandler} */
      {
        scheme: "https",
        domainHost: http.domainHost,
        parse: httpParse,
        serialize: httpSerialize
      }
    );
    var ws = (
      /** @type {SchemeHandler} */
      {
        scheme: "ws",
        domainHost: true,
        parse: wsParse,
        serialize: wsSerialize
      }
    );
    var wss = (
      /** @type {SchemeHandler} */
      {
        scheme: "wss",
        domainHost: ws.domainHost,
        parse: ws.parse,
        serialize: ws.serialize
      }
    );
    var urn = (
      /** @type {SchemeHandler} */
      {
        scheme: "urn",
        parse: urnParse,
        serialize: urnSerialize,
        skipNormalize: true
      }
    );
    var urnuuid = (
      /** @type {SchemeHandler} */
      {
        scheme: "urn:uuid",
        parse: urnuuidParse,
        serialize: urnuuidSerialize,
        skipNormalize: true
      }
    );
    var SCHEMES = (
      /** @type {Record<SchemeName, SchemeHandler>} */
      {
        http,
        https,
        ws,
        wss,
        urn,
        "urn:uuid": urnuuid
      }
    );
    Object.setPrototypeOf(SCHEMES, null);
    function getSchemeHandler(scheme) {
      return scheme && (SCHEMES[
        /** @type {SchemeName} */
        scheme
      ] || SCHEMES[
        /** @type {SchemeName} */
        scheme.toLowerCase()
      ]) || void 0;
    }
    module.exports = {
      wsIsSecure,
      SCHEMES,
      isValidSchemeName,
      getSchemeHandler
    };
  }
});

// node_modules/fast-uri/index.js
var require_fast_uri = __commonJS({
  "node_modules/fast-uri/index.js"(exports, module) {
    "use strict";
    var { normalizeIPv6, removeDotSegments, recomposeAuthority, normalizePercentEncoding, normalizePathEncoding, serializePathEncoding, normalizeQueryFragmentEncoding, encodeQuery, encodeFragment, reescapeHostDelimiters, isIPv4, nonSimpleDomain } = require_utils();
    var { SCHEMES, getSchemeHandler } = require_schemes();
    var VALID_SCHEME = /^[A-Za-z][A-Za-z0-9+.-]*$/u;
    var MALFORMED_SCHEME_ERROR = "URI scheme is malformed.";
    function decodeValidScheme(scheme) {
      const decodedScheme = unescape(String(scheme));
      if (!VALID_SCHEME.test(decodedScheme)) {
        throw new TypeError(MALFORMED_SCHEME_ERROR);
      }
      return decodedScheme;
    }
    function normalize(uri, options2) {
      if (typeof uri === "string") {
        uri = /** @type {T} */
        normalizeString(uri, options2);
      } else if (typeof uri === "object") {
        uri = /** @type {T} */
        parse(serialize(uri, options2), options2);
      }
      return uri;
    }
    function resolve(baseURI, relativeURI, options2) {
      const schemelessOptions = options2 ? Object.assign({ scheme: "null" }, options2) : { scheme: "null" };
      const {
        parsed: baseParsed,
        malformedAuthorityOrPort: baseMalformed,
        malformedPercentEncoding: baseMalformedPercentEncoding,
        malformedSchemeSpecific: baseMalformedSchemeSpecific,
        malformedHost: baseMalformedHost,
        malformedScheme: baseMalformedScheme
      } = parseWithStatus(baseURI, schemelessOptions);
      const {
        parsed: relativeParsed,
        malformedAuthorityOrPort: relativeMalformed,
        malformedPercentEncoding: relativeMalformedPercentEncoding,
        malformedSchemeSpecific: relativeMalformedSchemeSpecific,
        malformedHost: relativeMalformedHost,
        malformedScheme: relativeMalformedScheme
      } = parseWithStatus(relativeURI, schemelessOptions);
      if (baseMalformed || relativeMalformed || baseMalformedPercentEncoding || relativeMalformedPercentEncoding || baseMalformedSchemeSpecific || relativeMalformedSchemeSpecific || baseMalformedHost || relativeMalformedHost || baseMalformedScheme || relativeMalformedScheme) {
        throw new Error(baseParsed.error || relativeParsed.error || "URI is malformed.");
      }
      const resolved = resolveComponent(baseParsed, relativeParsed, schemelessOptions, true);
      const resolvedSchemeHandler = getSchemeHandler(options2 && options2.scheme || resolved.scheme);
      const resolvedHost = resolved.host;
      const resolvedHostIsIP = resolvedHost !== void 0 && resolvedHost !== "" && (isIPv4(resolvedHost) || normalizeIPv6(resolvedHost).isIPV6);
      canonicalizeHost(resolved, options2 || {}, resolvedSchemeHandler, resolvedHostIsIP);
      const encodedASCIIHost = resolvedHost && resolvedHost.indexOf("%") !== -1 && !/\P{ASCII}/u.test(resolvedHost);
      if (resolved.error && !encodedASCIIHost) {
        throw new Error(resolved.error);
      }
      schemelessOptions.skipEscape = true;
      return serialize(resolved, schemelessOptions);
    }
    function resolveComponent(base, relative, options2, skipNormalization) {
      const target = {};
      if (!skipNormalization) {
        base = parse(serialize(base, options2), options2);
        relative = parse(serialize(relative, options2), options2);
      }
      options2 = options2 || {};
      if (!options2.tolerant && relative.scheme) {
        target.scheme = relative.scheme;
        target.userinfo = relative.userinfo;
        target.host = relative.host;
        target.port = relative.port;
        target.path = removeDotSegments(relative.path || "");
        target.query = relative.query;
      } else {
        if (relative.userinfo !== void 0 || relative.host !== void 0 || relative.port !== void 0) {
          target.userinfo = relative.userinfo;
          target.host = relative.host;
          target.port = relative.port;
          target.path = removeDotSegments(relative.path || "");
          target.query = relative.query;
        } else {
          if (!relative.path) {
            target.path = base.path;
            if (relative.query !== void 0) {
              target.query = relative.query;
            } else {
              target.query = base.query;
            }
          } else {
            if (relative.path[0] === "/") {
              target.path = removeDotSegments(relative.path);
            } else {
              if ((base.userinfo !== void 0 || base.host !== void 0 || base.port !== void 0) && !base.path) {
                target.path = "/" + relative.path;
              } else if (!base.path) {
                target.path = relative.path;
              } else {
                target.path = base.path.slice(0, base.path.lastIndexOf("/") + 1) + relative.path;
              }
              target.path = removeDotSegments(target.path);
            }
            target.query = relative.query;
          }
          target.userinfo = base.userinfo;
          target.host = base.host;
          target.port = base.port;
        }
        target.scheme = base.scheme;
      }
      target.fragment = relative.fragment;
      return target;
    }
    function equal(uriA, uriB, options2) {
      const normalizedA = normalizeComparableURI(uriA, options2);
      const normalizedB = normalizeComparableURI(uriB, options2);
      return normalizedA !== void 0 && normalizedB !== void 0 && normalizedA === normalizedB;
    }
    function serialize(cmpts, opts) {
      const component = {
        host: cmpts.host,
        scheme: cmpts.scheme,
        userinfo: cmpts.userinfo,
        port: cmpts.port,
        path: cmpts.path,
        query: cmpts.query,
        nid: cmpts.nid,
        nss: cmpts.nss,
        uuid: cmpts.uuid,
        fragment: cmpts.fragment,
        reference: cmpts.reference,
        resourceName: cmpts.resourceName,
        secure: cmpts.secure,
        error: ""
      };
      const options2 = Object.assign({}, opts);
      const uriTokens = [];
      if (component.scheme) {
        component.scheme = decodeValidScheme(component.scheme);
      }
      const schemeHandler = getSchemeHandler(options2.scheme || component.scheme);
      if (schemeHandler && schemeHandler.serialize) schemeHandler.serialize(component, options2);
      const hasAuthority = component.userinfo !== void 0 || component.host !== void 0 || component.port !== void 0;
      const pathNoScheme = !options2.skipEscape && component.scheme === void 0 && !hasAuthority;
      if (component.path !== void 0) {
        if (!options2.skipEscape) {
          component.path = serializePathEncoding(component.path, pathNoScheme);
        } else {
          component.path = normalizePercentEncoding(component.path);
        }
      }
      if (options2.reference !== "suffix" && component.scheme) {
        component.scheme = decodeValidScheme(component.scheme);
        uriTokens.push(component.scheme, ":");
      }
      const authority = recomposeAuthority(component);
      if (authority !== void 0) {
        if (options2.reference !== "suffix") {
          uriTokens.push("//");
        }
        uriTokens.push(authority);
        if (component.path && component.path[0] !== "/") {
          uriTokens.push("/");
        }
      }
      if (component.path !== void 0) {
        let s = component.path;
        if (!options2.absolutePath && (!schemeHandler || !schemeHandler.absolutePath)) {
          s = removeDotSegments(s);
        }
        if (pathNoScheme) {
          s = serializePathEncoding(s, true);
        }
        if (authority === void 0 && s[0] === "/" && s[1] === "/") {
          s = "/%2F" + s.slice(2);
        }
        uriTokens.push(s);
      }
      if (component.query !== void 0) {
        uriTokens.push("?", encodeQuery(component.query));
      }
      if (component.fragment !== void 0) {
        uriTokens.push("#", encodeFragment(component.fragment));
      }
      return uriTokens.join("");
    }
    var URI_PARSE = /^(?:([^#/:?]+):)?(?:\/\/((?:([^#/?@]*)@)?(\[[^#/?\]]+\]|[^#/:?]*)(?::(\d*))?))?([^#?]*)(?:\?([^#]*))?(?:#((?:.|[\n\r])*))?/u;
    var AUTHORITY_PREFIX = /^(?:[^#/:?]+:)?\/\/([^/?#]*)/;
    var AUTHORITY_INTRODUCER_REGION = /^(?:[^#/:?]+:)?([/\\\t\n\r]*)/;
    function getParseError(parsed, matches) {
      if (matches[2] !== void 0 && parsed.path && parsed.path[0] !== "/") {
        return 'URI path must start with "/" when authority is present.';
      }
      if (typeof parsed.port === "number" && (parsed.port < 0 || parsed.port > 65535)) {
        return "URI port is malformed.";
      }
      return void 0;
    }
    function hasMalformedPercentEncoding(component) {
      if (component === void 0) return false;
      let percent = component.indexOf("%");
      while (percent !== -1) {
        if (percent + 2 >= component.length || !/^[\da-f]{2}$/iu.test(component.slice(percent + 1, percent + 3))) {
          return true;
        }
        percent = component.indexOf("%", percent + 3);
      }
      return false;
    }
    function isIPLiteral(host) {
      return host[0] === "[" && host[host.length - 1] === "]";
    }
    function hasMalformedComponentPercentEncoding(matches) {
      const host = matches[4];
      return hasMalformedPercentEncoding(matches[3]) || host !== void 0 && !isIPLiteral(host) && hasMalformedPercentEncoding(host) || hasMalformedPercentEncoding(matches[6]) || hasMalformedPercentEncoding(matches[7]) || hasMalformedPercentEncoding(matches[8]);
    }
    function canonicalizeHost(parsed, options2, schemeHandler, isIP) {
      if (!options2.unicodeSupport && (!schemeHandler || !schemeHandler.unicodeSupport) && parsed.host && !isIPLiteral(parsed.host) && (options2.domainHost || schemeHandler && schemeHandler.domainHost) && isIP === false && nonSimpleDomain(parsed.host)) {
        try {
          parsed.host = new URL("http://" + parsed.host).hostname;
        } catch (e) {
          parsed.error = parsed.error || "Host's domain name can not be converted to ASCII: " + e;
          return true;
        }
      }
      return false;
    }
    function parseWithStatus(uri, opts) {
      const options2 = Object.assign({}, opts);
      const parsed = {
        scheme: void 0,
        userinfo: void 0,
        host: "",
        port: void 0,
        path: "",
        query: void 0,
        fragment: void 0
      };
      let malformedAuthorityOrPort = false;
      let malformedPercentEncoding = false;
      let malformedSchemeSpecific = false;
      let malformedHost = false;
      let malformedIPLiteral = false;
      let malformedScheme = false;
      let isIP = false;
      if (options2.reference === "suffix") {
        if (options2.scheme) {
          uri = options2.scheme + ":" + uri;
        } else {
          uri = "//" + uri;
        }
      }
      const authorityMatch = uri.match(AUTHORITY_PREFIX);
      if (authorityMatch !== null && authorityMatch[1].indexOf("\\") !== -1) {
        parsed.error = "URI authority must not contain a literal backslash.";
        malformedAuthorityOrPort = true;
      }
      const introducerMatch = uri.match(AUTHORITY_INTRODUCER_REGION);
      if (introducerMatch !== null) {
        const region = introducerMatch[1];
        const normalizedRegion = region.replace(/[\t\n\r]/g, "");
        if (normalizedRegion.length >= 2) {
          if (normalizedRegion.slice(0, 2) !== "//") {
            parsed.error = parsed.error || "URI authority must not contain a literal backslash.";
            malformedAuthorityOrPort = true;
          } else if (region.length !== normalizedRegion.length) {
            parsed.error = parsed.error || "URI authority introducer must not contain whitespace.";
            malformedAuthorityOrPort = true;
          }
        }
      }
      const matches = uri.match(URI_PARSE);
      if (matches) {
        parsed.scheme = matches[1];
        parsed.userinfo = matches[3];
        parsed.host = matches[4];
        parsed.port = parseInt(matches[5], 10);
        parsed.path = matches[6] || "";
        parsed.query = matches[7];
        parsed.fragment = matches[8];
        if (parsed.scheme !== void 0) {
          const decodedScheme = unescape(parsed.scheme);
          if (VALID_SCHEME.test(decodedScheme)) {
            parsed.scheme = decodedScheme.toLowerCase();
          } else {
            parsed.error = parsed.error || MALFORMED_SCHEME_ERROR;
            malformedScheme = true;
          }
        }
        malformedPercentEncoding = hasMalformedComponentPercentEncoding(matches);
        if (malformedPercentEncoding) {
          parsed.error = parsed.error || "URI contains malformed percent-encoding.";
        }
        if (isNaN(parsed.port)) {
          parsed.port = matches[5];
        }
        const parseError = getParseError(parsed, matches);
        if (parseError !== void 0) {
          parsed.error = parsed.error || parseError;
          malformedAuthorityOrPort = true;
        }
        if (parsed.host) {
          const ipv4result = isIPv4(parsed.host);
          if (ipv4result === false) {
            const bracketedIPLiteral = isIPLiteral(parsed.host);
            const hasIPLiteralBracket = parsed.host.indexOf("[") !== -1 || parsed.host.indexOf("]") !== -1;
            const ipv6result = normalizeIPv6(parsed.host);
            isIP = ipv6result.isIPV6 || ipv6result.isIPVFuture === true;
            malformedIPLiteral = hasIPLiteralBracket && (!bracketedIPLiteral || ipv6result.error === true);
            parsed.host = isIP ? ipv6result.host : ipv6result.host.toLowerCase();
            if (malformedIPLiteral) {
              parsed.error = parsed.error || "URI host is malformed.";
              malformedAuthorityOrPort = true;
            }
          } else {
            isIP = true;
          }
        }
        if (parsed.scheme === void 0 && parsed.userinfo === void 0 && parsed.host === void 0 && parsed.port === void 0 && parsed.query === void 0 && !parsed.path) {
          parsed.reference = "same-document";
        } else if (parsed.scheme === void 0) {
          parsed.reference = "relative";
        } else if (parsed.fragment === void 0) {
          parsed.reference = "absolute";
        } else {
          parsed.reference = "uri";
        }
        if (options2.reference && options2.reference !== "suffix" && options2.reference !== parsed.reference) {
          parsed.error = parsed.error || "URI is not a " + options2.reference + " reference.";
        }
        const schemeHandler = getSchemeHandler(options2.scheme || parsed.scheme);
        if (!malformedIPLiteral) {
          malformedHost = canonicalizeHost(parsed, options2, schemeHandler, isIP);
        }
        if (uri.indexOf("%") !== -1 && parsed.host !== void 0 && !malformedIPLiteral) {
          let host = isIP ? parsed.host : normalizePercentEncoding(parsed.host, true);
          if (!isIP) {
            host = normalizePercentEncoding(host.toLowerCase());
          }
          parsed.host = reescapeHostDelimiters(host, isIP);
        }
        if (!schemeHandler || schemeHandler && !schemeHandler.skipNormalize) {
          if (parsed.path) {
            parsed.path = normalizePathEncoding(parsed.path);
          }
          if (parsed.query) {
            parsed.query = normalizeQueryFragmentEncoding(parsed.query);
          }
          if (parsed.fragment) {
            parsed.fragment = normalizeQueryFragmentEncoding(parsed.fragment);
          }
        }
        if (schemeHandler && schemeHandler.parse) {
          schemeHandler.parse(parsed, options2);
          if (schemeHandler === SCHEMES.urn && parsed.nid === void 0) {
            malformedSchemeSpecific = true;
          }
        }
      } else {
        parsed.error = parsed.error || "URI can not be parsed.";
      }
      return { parsed, malformedAuthorityOrPort, malformedPercentEncoding, malformedSchemeSpecific, malformedHost, malformedScheme };
    }
    function parse(uri, opts) {
      return parseWithStatus(uri, opts).parsed;
    }
    function normalizeString(uri, opts) {
      return normalizeStringWithStatus(uri, opts).normalized;
    }
    function normalizeStringWithStatus(uri, opts) {
      const { parsed, malformedAuthorityOrPort, malformedPercentEncoding, malformedSchemeSpecific, malformedHost, malformedScheme } = parseWithStatus(uri, opts);
      return {
        normalized: malformedAuthorityOrPort || malformedPercentEncoding || malformedSchemeSpecific || malformedHost || malformedScheme ? uri : serialize(parsed, opts),
        malformedAuthorityOrPort,
        malformedPercentEncoding,
        malformedSchemeSpecific,
        malformedHost,
        malformedScheme
      };
    }
    function normalizeComparableURI(uri, opts) {
      if (typeof uri !== "string" && typeof uri !== "object") {
        return void 0;
      }
      let value;
      try {
        value = typeof uri === "string" ? uri : serialize(uri, opts);
      } catch {
        return void 0;
      }
      const { normalized, malformedAuthorityOrPort, malformedPercentEncoding, malformedSchemeSpecific, malformedHost, malformedScheme } = normalizeStringWithStatus(value, opts);
      return malformedAuthorityOrPort || malformedPercentEncoding || malformedSchemeSpecific || malformedHost || malformedScheme ? void 0 : normalized;
    }
    var fastUri = {
      SCHEMES,
      normalize,
      resolve,
      resolveComponent,
      equal,
      serialize,
      parse
    };
    module.exports = fastUri;
    module.exports.default = fastUri;
    module.exports.fastUri = fastUri;
  }
});

// node_modules/ajv/dist/runtime/uri.js
var require_uri = __commonJS({
  "node_modules/ajv/dist/runtime/uri.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var uri = require_fast_uri();
    uri.code = 'require("ajv/dist/runtime/uri").default';
    exports.default = uri;
  }
});

// node_modules/ajv/dist/core.js
var require_core = __commonJS({
  "node_modules/ajv/dist/core.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CodeGen = exports.Name = exports.nil = exports.stringify = exports.str = exports._ = exports.KeywordCxt = void 0;
    var validate_1 = require_validate();
    Object.defineProperty(exports, "KeywordCxt", { enumerable: true, get: function() {
      return validate_1.KeywordCxt;
    } });
    var codegen_1 = require_codegen();
    Object.defineProperty(exports, "_", { enumerable: true, get: function() {
      return codegen_1._;
    } });
    Object.defineProperty(exports, "str", { enumerable: true, get: function() {
      return codegen_1.str;
    } });
    Object.defineProperty(exports, "stringify", { enumerable: true, get: function() {
      return codegen_1.stringify;
    } });
    Object.defineProperty(exports, "nil", { enumerable: true, get: function() {
      return codegen_1.nil;
    } });
    Object.defineProperty(exports, "Name", { enumerable: true, get: function() {
      return codegen_1.Name;
    } });
    Object.defineProperty(exports, "CodeGen", { enumerable: true, get: function() {
      return codegen_1.CodeGen;
    } });
    var validation_error_1 = require_validation_error();
    var ref_error_1 = require_ref_error();
    var rules_1 = require_rules();
    var compile_1 = require_compile();
    var codegen_2 = require_codegen();
    var resolve_1 = require_resolve();
    var dataType_1 = require_dataType();
    var util_1 = require_util();
    var $dataRefSchema = require_data();
    var uri_1 = require_uri();
    var defaultRegExp = (str, flags) => new RegExp(str, flags);
    defaultRegExp.code = "new RegExp";
    var META_IGNORE_OPTIONS = ["removeAdditional", "useDefaults", "coerceTypes"];
    var EXT_SCOPE_NAMES = /* @__PURE__ */ new Set([
      "validate",
      "serialize",
      "parse",
      "wrapper",
      "root",
      "schema",
      "keyword",
      "pattern",
      "formats",
      "validate$data",
      "func",
      "obj",
      "Error"
    ]);
    var removedOptions = {
      errorDataPath: "",
      format: "`validateFormats: false` can be used instead.",
      nullable: '"nullable" keyword is supported by default.',
      jsonPointers: "Deprecated jsPropertySyntax can be used instead.",
      extendRefs: "Deprecated ignoreKeywordsWithRef can be used instead.",
      missingRefs: "Pass empty schema with $id that should be ignored to ajv.addSchema.",
      processCode: "Use option `code: {process: (code, schemaEnv: object) => string}`",
      sourceCode: "Use option `code: {source: true}`",
      strictDefaults: "It is default now, see option `strict`.",
      strictKeywords: "It is default now, see option `strict`.",
      uniqueItems: '"uniqueItems" keyword is always validated.',
      unknownFormats: "Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` option).",
      cache: "Map is used as cache, schema object as key.",
      serialize: "Map is used as cache, schema object as key.",
      ajvErrors: "It is default now."
    };
    var deprecatedOptions = {
      ignoreKeywordsWithRef: "",
      jsPropertySyntax: "",
      unicode: '"minLength"/"maxLength" account for unicode characters by default.'
    };
    var MAX_EXPRESSION = 200;
    function requiredOptions(o) {
      var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _0;
      const s = o.strict;
      const _optz = (_a = o.code) === null || _a === void 0 ? void 0 : _a.optimize;
      const optimize = _optz === true || _optz === void 0 ? 1 : _optz || 0;
      const regExp = (_c = (_b = o.code) === null || _b === void 0 ? void 0 : _b.regExp) !== null && _c !== void 0 ? _c : defaultRegExp;
      const uriResolver = (_d = o.uriResolver) !== null && _d !== void 0 ? _d : uri_1.default;
      return {
        strictSchema: (_f = (_e = o.strictSchema) !== null && _e !== void 0 ? _e : s) !== null && _f !== void 0 ? _f : true,
        strictNumbers: (_h = (_g = o.strictNumbers) !== null && _g !== void 0 ? _g : s) !== null && _h !== void 0 ? _h : true,
        strictTypes: (_k = (_j = o.strictTypes) !== null && _j !== void 0 ? _j : s) !== null && _k !== void 0 ? _k : "log",
        strictTuples: (_m = (_l = o.strictTuples) !== null && _l !== void 0 ? _l : s) !== null && _m !== void 0 ? _m : "log",
        strictRequired: (_p = (_o = o.strictRequired) !== null && _o !== void 0 ? _o : s) !== null && _p !== void 0 ? _p : false,
        code: o.code ? { ...o.code, optimize, regExp } : { optimize, regExp },
        loopRequired: (_q = o.loopRequired) !== null && _q !== void 0 ? _q : MAX_EXPRESSION,
        loopEnum: (_r = o.loopEnum) !== null && _r !== void 0 ? _r : MAX_EXPRESSION,
        meta: (_s = o.meta) !== null && _s !== void 0 ? _s : true,
        messages: (_t = o.messages) !== null && _t !== void 0 ? _t : true,
        inlineRefs: (_u = o.inlineRefs) !== null && _u !== void 0 ? _u : true,
        schemaId: (_v = o.schemaId) !== null && _v !== void 0 ? _v : "$id",
        addUsedSchema: (_w = o.addUsedSchema) !== null && _w !== void 0 ? _w : true,
        validateSchema: (_x = o.validateSchema) !== null && _x !== void 0 ? _x : true,
        validateFormats: (_y = o.validateFormats) !== null && _y !== void 0 ? _y : true,
        unicodeRegExp: (_z = o.unicodeRegExp) !== null && _z !== void 0 ? _z : true,
        int32range: (_0 = o.int32range) !== null && _0 !== void 0 ? _0 : true,
        uriResolver
      };
    }
    var Ajv = class {
      constructor(opts = {}) {
        this.schemas = {};
        this.refs = {};
        this.formats = /* @__PURE__ */ Object.create(null);
        this._compilations = /* @__PURE__ */ new Set();
        this._loading = {};
        this._cache = /* @__PURE__ */ new Map();
        opts = this.opts = { ...opts, ...requiredOptions(opts) };
        const { es5, lines } = this.opts.code;
        this.scope = new codegen_2.ValueScope({ scope: {}, prefixes: EXT_SCOPE_NAMES, es5, lines });
        this.logger = getLogger(opts.logger);
        const formatOpt = opts.validateFormats;
        opts.validateFormats = false;
        this.RULES = (0, rules_1.getRules)();
        checkOptions.call(this, removedOptions, opts, "NOT SUPPORTED");
        checkOptions.call(this, deprecatedOptions, opts, "DEPRECATED", "warn");
        this._metaOpts = getMetaSchemaOptions.call(this);
        if (opts.formats)
          addInitialFormats.call(this);
        this._addVocabularies();
        this._addDefaultMetaSchema();
        if (opts.keywords)
          addInitialKeywords.call(this, opts.keywords);
        if (typeof opts.meta == "object")
          this.addMetaSchema(opts.meta);
        addInitialSchemas.call(this);
        opts.validateFormats = formatOpt;
      }
      _addVocabularies() {
        this.addKeyword("$async");
      }
      _addDefaultMetaSchema() {
        const { $data, meta, schemaId } = this.opts;
        let _dataRefSchema = $dataRefSchema;
        if (schemaId === "id") {
          _dataRefSchema = { ...$dataRefSchema };
          _dataRefSchema.id = _dataRefSchema.$id;
          delete _dataRefSchema.$id;
        }
        if (meta && $data)
          this.addMetaSchema(_dataRefSchema, _dataRefSchema[schemaId], false);
      }
      defaultMeta() {
        const { meta, schemaId } = this.opts;
        return this.opts.defaultMeta = typeof meta == "object" ? meta[schemaId] || meta : void 0;
      }
      validate(schemaKeyRef, data) {
        let v;
        if (typeof schemaKeyRef == "string") {
          v = this.getSchema(schemaKeyRef);
          if (!v)
            throw new Error(`no schema with key or ref "${schemaKeyRef}"`);
        } else {
          v = this.compile(schemaKeyRef);
        }
        const valid = v(data);
        if (!("$async" in v))
          this.errors = v.errors;
        return valid;
      }
      compile(schema, _meta) {
        const sch = this._addSchema(schema, _meta);
        return sch.validate || this._compileSchemaEnv(sch);
      }
      compileAsync(schema, meta) {
        if (typeof this.opts.loadSchema != "function") {
          throw new Error("options.loadSchema should be a function");
        }
        const { loadSchema } = this.opts;
        return runCompileAsync.call(this, schema, meta);
        async function runCompileAsync(_schema, _meta) {
          await loadMetaSchema.call(this, _schema.$schema);
          const sch = this._addSchema(_schema, _meta);
          return sch.validate || _compileAsync.call(this, sch);
        }
        async function loadMetaSchema($ref) {
          if ($ref && !this.getSchema($ref)) {
            await runCompileAsync.call(this, { $ref }, true);
          }
        }
        async function _compileAsync(sch) {
          try {
            return this._compileSchemaEnv(sch);
          } catch (e) {
            if (!(e instanceof ref_error_1.default))
              throw e;
            checkLoaded.call(this, e);
            await loadMissingSchema.call(this, e.missingSchema);
            return _compileAsync.call(this, sch);
          }
        }
        function checkLoaded({ missingSchema: ref, missingRef }) {
          if (this.refs[ref]) {
            throw new Error(`AnySchema ${ref} is loaded but ${missingRef} cannot be resolved`);
          }
        }
        async function loadMissingSchema(ref) {
          const _schema = await _loadSchema.call(this, ref);
          if (!this.refs[ref])
            await loadMetaSchema.call(this, _schema.$schema);
          if (!this.refs[ref])
            this.addSchema(_schema, ref, meta);
        }
        async function _loadSchema(ref) {
          const p = this._loading[ref];
          if (p)
            return p;
          try {
            return await (this._loading[ref] = loadSchema(ref));
          } finally {
            delete this._loading[ref];
          }
        }
      }
      // Adds schema to the instance
      addSchema(schema, key, _meta, _validateSchema = this.opts.validateSchema) {
        if (Array.isArray(schema)) {
          for (const sch of schema)
            this.addSchema(sch, void 0, _meta, _validateSchema);
          return this;
        }
        let id;
        if (typeof schema === "object") {
          const { schemaId } = this.opts;
          id = schema[schemaId];
          if (id !== void 0 && typeof id != "string") {
            throw new Error(`schema ${schemaId} must be string`);
          }
        }
        key = (0, resolve_1.normalizeId)(key || id);
        this._checkUnique(key);
        this.schemas[key] = this._addSchema(schema, _meta, key, _validateSchema, true);
        return this;
      }
      // Add schema that will be used to validate other schemas
      // options in META_IGNORE_OPTIONS are alway set to false
      addMetaSchema(schema, key, _validateSchema = this.opts.validateSchema) {
        this.addSchema(schema, key, true, _validateSchema);
        return this;
      }
      //  Validate schema against its meta-schema
      validateSchema(schema, throwOrLogError) {
        if (typeof schema == "boolean")
          return true;
        let $schema;
        $schema = schema.$schema;
        if ($schema !== void 0 && typeof $schema != "string") {
          throw new Error("$schema must be a string");
        }
        $schema = $schema || this.opts.defaultMeta || this.defaultMeta();
        if (!$schema) {
          this.logger.warn("meta-schema not available");
          this.errors = null;
          return true;
        }
        const valid = this.validate($schema, schema);
        if (!valid && throwOrLogError) {
          const message = "schema is invalid: " + this.errorsText();
          if (this.opts.validateSchema === "log")
            this.logger.error(message);
          else
            throw new Error(message);
        }
        return valid;
      }
      // Get compiled schema by `key` or `ref`.
      // (`key` that was passed to `addSchema` or full schema reference - `schema.$id` or resolved id)
      getSchema(keyRef) {
        let sch;
        while (typeof (sch = getSchEnv.call(this, keyRef)) == "string")
          keyRef = sch;
        if (sch === void 0) {
          const { schemaId } = this.opts;
          const root = new compile_1.SchemaEnv({ schema: {}, schemaId });
          sch = compile_1.resolveSchema.call(this, root, keyRef);
          if (!sch)
            return;
          this.refs[keyRef] = sch;
        }
        return sch.validate || this._compileSchemaEnv(sch);
      }
      // Remove cached schema(s).
      // If no parameter is passed all schemas but meta-schemas are removed.
      // If RegExp is passed all schemas with key/id matching pattern but meta-schemas are removed.
      // Even if schema is referenced by other schemas it still can be removed as other schemas have local references.
      removeSchema(schemaKeyRef) {
        if (schemaKeyRef instanceof RegExp) {
          this._removeAllSchemas(this.schemas, schemaKeyRef);
          this._removeAllSchemas(this.refs, schemaKeyRef);
          return this;
        }
        switch (typeof schemaKeyRef) {
          case "undefined":
            this._removeAllSchemas(this.schemas);
            this._removeAllSchemas(this.refs);
            this._cache.clear();
            return this;
          case "string": {
            const sch = getSchEnv.call(this, schemaKeyRef);
            if (typeof sch == "object")
              this._cache.delete(sch.schema);
            delete this.schemas[schemaKeyRef];
            delete this.refs[schemaKeyRef];
            return this;
          }
          case "object": {
            const cacheKey = schemaKeyRef;
            this._cache.delete(cacheKey);
            let id = schemaKeyRef[this.opts.schemaId];
            if (id) {
              id = (0, resolve_1.normalizeId)(id);
              delete this.schemas[id];
              delete this.refs[id];
            }
            return this;
          }
          default:
            throw new Error("ajv.removeSchema: invalid parameter");
        }
      }
      // add "vocabulary" - a collection of keywords
      addVocabulary(definitions) {
        for (const def of definitions)
          this.addKeyword(def);
        return this;
      }
      addKeyword(kwdOrDef, def) {
        let keyword;
        if (typeof kwdOrDef == "string") {
          keyword = kwdOrDef;
          if (typeof def == "object") {
            this.logger.warn("these parameters are deprecated, see docs for addKeyword");
            def.keyword = keyword;
          }
        } else if (typeof kwdOrDef == "object" && def === void 0) {
          def = kwdOrDef;
          keyword = def.keyword;
          if (Array.isArray(keyword) && !keyword.length) {
            throw new Error("addKeywords: keyword must be string or non-empty array");
          }
        } else {
          throw new Error("invalid addKeywords parameters");
        }
        checkKeyword.call(this, keyword, def);
        if (!def) {
          (0, util_1.eachItem)(keyword, (kwd) => addRule.call(this, kwd));
          return this;
        }
        keywordMetaschema.call(this, def);
        const definition = {
          ...def,
          type: (0, dataType_1.getJSONTypes)(def.type),
          schemaType: (0, dataType_1.getJSONTypes)(def.schemaType)
        };
        (0, util_1.eachItem)(keyword, definition.type.length === 0 ? (k) => addRule.call(this, k, definition) : (k) => definition.type.forEach((t) => addRule.call(this, k, definition, t)));
        return this;
      }
      getKeyword(keyword) {
        const rule = this.RULES.all[keyword];
        return typeof rule == "object" ? rule.definition : !!rule;
      }
      // Remove keyword
      removeKeyword(keyword) {
        const { RULES } = this;
        delete RULES.keywords[keyword];
        delete RULES.all[keyword];
        for (const group of RULES.rules) {
          const i = group.rules.findIndex((rule) => rule.keyword === keyword);
          if (i >= 0)
            group.rules.splice(i, 1);
        }
        return this;
      }
      // Add format
      addFormat(name, format) {
        if (typeof format == "string")
          format = new RegExp(format);
        this.formats[name] = format;
        return this;
      }
      errorsText(errors = this.errors, { separator = ", ", dataVar = "data" } = {}) {
        if (!errors || errors.length === 0)
          return "No errors";
        return errors.map((e) => `${dataVar}${e.instancePath} ${e.message}`).reduce((text5, msg) => text5 + separator + msg);
      }
      $dataMetaSchema(metaSchema, keywordsJsonPointers) {
        const rules = this.RULES.all;
        metaSchema = JSON.parse(JSON.stringify(metaSchema));
        for (const jsonPointer of keywordsJsonPointers) {
          const segments = jsonPointer.split("/").slice(1);
          let keywords = metaSchema;
          for (const seg of segments)
            keywords = keywords[seg];
          for (const key in rules) {
            const rule = rules[key];
            if (typeof rule != "object")
              continue;
            const { $data } = rule.definition;
            const schema = keywords[key];
            if ($data && schema)
              keywords[key] = schemaOrData(schema);
          }
        }
        return metaSchema;
      }
      _removeAllSchemas(schemas, regex) {
        for (const keyRef in schemas) {
          const sch = schemas[keyRef];
          if (!regex || regex.test(keyRef)) {
            if (typeof sch == "string") {
              delete schemas[keyRef];
            } else if (sch && !sch.meta) {
              this._cache.delete(sch.schema);
              delete schemas[keyRef];
            }
          }
        }
      }
      _addSchema(schema, meta, baseId, validateSchema = this.opts.validateSchema, addSchema = this.opts.addUsedSchema) {
        let id;
        const { schemaId } = this.opts;
        if (typeof schema == "object") {
          id = schema[schemaId];
        } else {
          if (this.opts.jtd)
            throw new Error("schema must be object");
          else if (typeof schema != "boolean")
            throw new Error("schema must be object or boolean");
        }
        let sch = this._cache.get(schema);
        if (sch !== void 0)
          return sch;
        baseId = (0, resolve_1.normalizeId)(id || baseId);
        const localRefs = resolve_1.getSchemaRefs.call(this, schema, baseId);
        sch = new compile_1.SchemaEnv({ schema, schemaId, meta, baseId, localRefs });
        this._cache.set(sch.schema, sch);
        if (addSchema && !baseId.startsWith("#")) {
          if (baseId)
            this._checkUnique(baseId);
          this.refs[baseId] = sch;
        }
        if (validateSchema)
          this.validateSchema(schema, true);
        return sch;
      }
      _checkUnique(id) {
        if (this.schemas[id] || this.refs[id]) {
          throw new Error(`schema with key or id "${id}" already exists`);
        }
      }
      _compileSchemaEnv(sch) {
        if (sch.meta)
          this._compileMetaSchema(sch);
        else
          compile_1.compileSchema.call(this, sch);
        if (!sch.validate)
          throw new Error("ajv implementation error");
        return sch.validate;
      }
      _compileMetaSchema(sch) {
        const currentOpts = this.opts;
        this.opts = this._metaOpts;
        try {
          compile_1.compileSchema.call(this, sch);
        } finally {
          this.opts = currentOpts;
        }
      }
    };
    Ajv.ValidationError = validation_error_1.default;
    Ajv.MissingRefError = ref_error_1.default;
    exports.default = Ajv;
    function checkOptions(checkOpts, options2, msg, log = "error") {
      for (const key in checkOpts) {
        const opt = key;
        if (opt in options2)
          this.logger[log](`${msg}: option ${key}. ${checkOpts[opt]}`);
      }
    }
    function getSchEnv(keyRef) {
      keyRef = (0, resolve_1.normalizeId)(keyRef);
      return this.schemas[keyRef] || this.refs[keyRef];
    }
    function addInitialSchemas() {
      const optsSchemas = this.opts.schemas;
      if (!optsSchemas)
        return;
      if (Array.isArray(optsSchemas))
        this.addSchema(optsSchemas);
      else
        for (const key in optsSchemas)
          this.addSchema(optsSchemas[key], key);
    }
    function addInitialFormats() {
      for (const name in this.opts.formats) {
        const format = this.opts.formats[name];
        if (format)
          this.addFormat(name, format);
      }
    }
    function addInitialKeywords(defs) {
      if (Array.isArray(defs)) {
        this.addVocabulary(defs);
        return;
      }
      this.logger.warn("keywords option as map is deprecated, pass array");
      for (const keyword in defs) {
        const def = defs[keyword];
        if (!def.keyword)
          def.keyword = keyword;
        this.addKeyword(def);
      }
    }
    function getMetaSchemaOptions() {
      const metaOpts = { ...this.opts };
      for (const opt of META_IGNORE_OPTIONS)
        delete metaOpts[opt];
      return metaOpts;
    }
    var noLogs = { log() {
    }, warn() {
    }, error() {
    } };
    function getLogger(logger) {
      if (logger === false)
        return noLogs;
      if (logger === void 0)
        return console;
      if (logger.log && logger.warn && logger.error)
        return logger;
      throw new Error("logger must implement log, warn and error methods");
    }
    var KEYWORD_NAME = /^[a-z_$][a-z0-9_$:-]*$/i;
    function checkKeyword(keyword, def) {
      const { RULES } = this;
      (0, util_1.eachItem)(keyword, (kwd) => {
        if (RULES.keywords[kwd])
          throw new Error(`Keyword ${kwd} is already defined`);
        if (!KEYWORD_NAME.test(kwd))
          throw new Error(`Keyword ${kwd} has invalid name`);
      });
      if (!def)
        return;
      if (def.$data && !("code" in def || "validate" in def)) {
        throw new Error('$data keyword must have "code" or "validate" function');
      }
    }
    function addRule(keyword, definition, dataType) {
      var _a;
      const post = definition === null || definition === void 0 ? void 0 : definition.post;
      if (dataType && post)
        throw new Error('keyword with "post" flag cannot have "type"');
      const { RULES } = this;
      let ruleGroup = post ? RULES.post : RULES.rules.find(({ type: t }) => t === dataType);
      if (!ruleGroup) {
        ruleGroup = { type: dataType, rules: [] };
        RULES.rules.push(ruleGroup);
      }
      RULES.keywords[keyword] = true;
      if (!definition)
        return;
      const rule = {
        keyword,
        definition: {
          ...definition,
          type: (0, dataType_1.getJSONTypes)(definition.type),
          schemaType: (0, dataType_1.getJSONTypes)(definition.schemaType)
        }
      };
      if (definition.before)
        addBeforeRule.call(this, ruleGroup, rule, definition.before);
      else
        ruleGroup.rules.push(rule);
      RULES.all[keyword] = rule;
      (_a = definition.implements) === null || _a === void 0 ? void 0 : _a.forEach((kwd) => this.addKeyword(kwd));
    }
    function addBeforeRule(ruleGroup, rule, before) {
      const i = ruleGroup.rules.findIndex((_rule) => _rule.keyword === before);
      if (i >= 0) {
        ruleGroup.rules.splice(i, 0, rule);
      } else {
        ruleGroup.rules.push(rule);
        this.logger.warn(`rule ${before} is not defined`);
      }
    }
    function keywordMetaschema(def) {
      let { metaSchema } = def;
      if (metaSchema === void 0)
        return;
      if (def.$data && this.opts.$data)
        metaSchema = schemaOrData(metaSchema);
      def.validateSchema = this.compile(metaSchema, true);
    }
    var $dataRef = {
      $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
    };
    function schemaOrData(schema) {
      return { anyOf: [schema, $dataRef] };
    }
  }
});

// node_modules/ajv/dist/vocabularies/core/id.js
var require_id = __commonJS({
  "node_modules/ajv/dist/vocabularies/core/id.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var def = {
      keyword: "id",
      code() {
        throw new Error('NOT SUPPORTED: keyword "id", use "$id" for schema ID');
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/core/ref.js
var require_ref = __commonJS({
  "node_modules/ajv/dist/vocabularies/core/ref.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.callRef = exports.getValidate = void 0;
    var ref_error_1 = require_ref_error();
    var code_1 = require_code2();
    var codegen_1 = require_codegen();
    var names_1 = require_names();
    var compile_1 = require_compile();
    var util_1 = require_util();
    var def = {
      keyword: "$ref",
      schemaType: "string",
      code(cxt) {
        const { gen, schema: $ref, it } = cxt;
        const { baseId, schemaEnv: env, validateName, opts, self } = it;
        const { root } = env;
        if (($ref === "#" || $ref === "#/") && baseId === root.baseId)
          return callRootRef();
        const schOrEnv = compile_1.resolveRef.call(self, root, baseId, $ref);
        if (schOrEnv === void 0)
          throw new ref_error_1.default(it.opts.uriResolver, baseId, $ref);
        if (schOrEnv instanceof compile_1.SchemaEnv)
          return callValidate(schOrEnv);
        return inlineRefSchema(schOrEnv);
        function callRootRef() {
          if (env === root)
            return callRef(cxt, validateName, env, env.$async);
          const rootName = gen.scopeValue("root", { ref: root });
          return callRef(cxt, (0, codegen_1._)`${rootName}.validate`, root, root.$async);
        }
        function callValidate(sch) {
          const v = getValidate(cxt, sch);
          callRef(cxt, v, sch, sch.$async);
        }
        function inlineRefSchema(sch) {
          const schName = gen.scopeValue("schema", opts.code.source === true ? { ref: sch, code: (0, codegen_1.stringify)(sch) } : { ref: sch });
          const valid = gen.name("valid");
          const schCxt = cxt.subschema({
            schema: sch,
            dataTypes: [],
            schemaPath: codegen_1.nil,
            topSchemaRef: schName,
            errSchemaPath: $ref
          }, valid);
          cxt.mergeEvaluated(schCxt);
          cxt.ok(valid);
        }
      }
    };
    function getValidate(cxt, sch) {
      const { gen } = cxt;
      return sch.validate ? gen.scopeValue("validate", { ref: sch.validate }) : (0, codegen_1._)`${gen.scopeValue("wrapper", { ref: sch })}.validate`;
    }
    exports.getValidate = getValidate;
    function callRef(cxt, v, sch, $async) {
      const { gen, it } = cxt;
      const { allErrors, schemaEnv: env, opts } = it;
      const passCxt = opts.passContext ? names_1.default.this : codegen_1.nil;
      if ($async)
        callAsyncRef();
      else
        callSyncRef();
      function callAsyncRef() {
        if (!env.$async)
          throw new Error("async schema referenced by sync schema");
        const valid = gen.let("valid");
        gen.try(() => {
          gen.code((0, codegen_1._)`await ${(0, code_1.callValidateCode)(cxt, v, passCxt)}`);
          addEvaluatedFrom(v);
          if (!allErrors)
            gen.assign(valid, true);
        }, (e) => {
          gen.if((0, codegen_1._)`!(${e} instanceof ${it.ValidationError})`, () => gen.throw(e));
          addErrorsFrom(e);
          if (!allErrors)
            gen.assign(valid, false);
        });
        cxt.ok(valid);
      }
      function callSyncRef() {
        cxt.result((0, code_1.callValidateCode)(cxt, v, passCxt), () => addEvaluatedFrom(v), () => addErrorsFrom(v));
      }
      function addErrorsFrom(source) {
        const errs = (0, codegen_1._)`${source}.errors`;
        gen.assign(names_1.default.vErrors, (0, codegen_1._)`${names_1.default.vErrors} === null ? ${errs} : ${names_1.default.vErrors}.concat(${errs})`);
        gen.assign(names_1.default.errors, (0, codegen_1._)`${names_1.default.vErrors}.length`);
      }
      function addEvaluatedFrom(source) {
        var _a;
        if (!it.opts.unevaluated)
          return;
        const schEvaluated = (_a = sch === null || sch === void 0 ? void 0 : sch.validate) === null || _a === void 0 ? void 0 : _a.evaluated;
        if (it.props !== true) {
          if (schEvaluated && !schEvaluated.dynamicProps) {
            if (schEvaluated.props !== void 0) {
              it.props = util_1.mergeEvaluated.props(gen, schEvaluated.props, it.props);
            }
          } else {
            const props = gen.var("props", (0, codegen_1._)`${source}.evaluated.props`);
            it.props = util_1.mergeEvaluated.props(gen, props, it.props, codegen_1.Name);
          }
        }
        if (it.items !== true) {
          if (schEvaluated && !schEvaluated.dynamicItems) {
            if (schEvaluated.items !== void 0) {
              it.items = util_1.mergeEvaluated.items(gen, schEvaluated.items, it.items);
            }
          } else {
            const items = gen.var("items", (0, codegen_1._)`${source}.evaluated.items`);
            it.items = util_1.mergeEvaluated.items(gen, items, it.items, codegen_1.Name);
          }
        }
      }
    }
    exports.callRef = callRef;
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/core/index.js
var require_core2 = __commonJS({
  "node_modules/ajv/dist/vocabularies/core/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var id_1 = require_id();
    var ref_1 = require_ref();
    var core = [
      "$schema",
      "$id",
      "$defs",
      "$vocabulary",
      { keyword: "$comment" },
      "definitions",
      id_1.default,
      ref_1.default
    ];
    exports.default = core;
  }
});

// node_modules/ajv/dist/vocabularies/validation/limitNumber.js
var require_limitNumber = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/limitNumber.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var ops = codegen_1.operators;
    var KWDs = {
      maximum: { okStr: "<=", ok: ops.LTE, fail: ops.GT },
      minimum: { okStr: ">=", ok: ops.GTE, fail: ops.LT },
      exclusiveMaximum: { okStr: "<", ok: ops.LT, fail: ops.GTE },
      exclusiveMinimum: { okStr: ">", ok: ops.GT, fail: ops.LTE }
    };
    var error = {
      message: ({ keyword, schemaCode }) => (0, codegen_1.str)`must be ${KWDs[keyword].okStr} ${schemaCode}`,
      params: ({ keyword, schemaCode }) => (0, codegen_1._)`{comparison: ${KWDs[keyword].okStr}, limit: ${schemaCode}}`
    };
    var def = {
      keyword: Object.keys(KWDs),
      type: "number",
      schemaType: "number",
      $data: true,
      error,
      code(cxt) {
        const { keyword, data, schemaCode } = cxt;
        cxt.fail$data((0, codegen_1._)`${data} ${KWDs[keyword].fail} ${schemaCode} || isNaN(${data})`);
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/validation/multipleOf.js
var require_multipleOf = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/multipleOf.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var error = {
      message: ({ schemaCode }) => (0, codegen_1.str)`must be multiple of ${schemaCode}`,
      params: ({ schemaCode }) => (0, codegen_1._)`{multipleOf: ${schemaCode}}`
    };
    var def = {
      keyword: "multipleOf",
      type: "number",
      schemaType: "number",
      $data: true,
      error,
      code(cxt) {
        const { gen, data, schemaCode, it } = cxt;
        const prec = it.opts.multipleOfPrecision;
        const res = gen.let("res");
        const invalid = prec ? (0, codegen_1._)`Math.abs(Math.round(${res}) - ${res}) > 1e-${prec}` : (0, codegen_1._)`${res} !== parseInt(${res})`;
        cxt.fail$data((0, codegen_1._)`(${schemaCode} === 0 || (${res} = ${data}/${schemaCode}, ${invalid}))`);
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/runtime/ucs2length.js
var require_ucs2length = __commonJS({
  "node_modules/ajv/dist/runtime/ucs2length.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    function ucs2length(str) {
      const len = str.length;
      let length = 0;
      let pos = 0;
      let value;
      while (pos < len) {
        length++;
        value = str.charCodeAt(pos++);
        if (value >= 55296 && value <= 56319 && pos < len) {
          value = str.charCodeAt(pos);
          if ((value & 64512) === 56320)
            pos++;
        }
      }
      return length;
    }
    exports.default = ucs2length;
    ucs2length.code = 'require("ajv/dist/runtime/ucs2length").default';
  }
});

// node_modules/ajv/dist/vocabularies/validation/limitLength.js
var require_limitLength = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/limitLength.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var ucs2length_1 = require_ucs2length();
    var error = {
      message({ keyword, schemaCode }) {
        const comp = keyword === "maxLength" ? "more" : "fewer";
        return (0, codegen_1.str)`must NOT have ${comp} than ${schemaCode} characters`;
      },
      params: ({ schemaCode }) => (0, codegen_1._)`{limit: ${schemaCode}}`
    };
    var def = {
      keyword: ["maxLength", "minLength"],
      type: "string",
      schemaType: "number",
      $data: true,
      error,
      code(cxt) {
        const { keyword, data, schemaCode, it } = cxt;
        const op = keyword === "maxLength" ? codegen_1.operators.GT : codegen_1.operators.LT;
        const len = it.opts.unicode === false ? (0, codegen_1._)`${data}.length` : (0, codegen_1._)`${(0, util_1.useFunc)(cxt.gen, ucs2length_1.default)}(${data})`;
        cxt.fail$data((0, codegen_1._)`${len} ${op} ${schemaCode}`);
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/validation/pattern.js
var require_pattern = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/pattern.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var code_1 = require_code2();
    var util_1 = require_util();
    var codegen_1 = require_codegen();
    var error = {
      message: ({ schemaCode }) => (0, codegen_1.str)`must match pattern "${schemaCode}"`,
      params: ({ schemaCode }) => (0, codegen_1._)`{pattern: ${schemaCode}}`
    };
    var def = {
      keyword: "pattern",
      type: "string",
      schemaType: "string",
      $data: true,
      error,
      code(cxt) {
        const { gen, data, $data, schema, schemaCode, it } = cxt;
        const u = it.opts.unicodeRegExp ? "u" : "";
        if ($data) {
          const { regExp } = it.opts.code;
          const regExpCode = regExp.code === "new RegExp" ? (0, codegen_1._)`new RegExp` : (0, util_1.useFunc)(gen, regExp);
          const valid = gen.let("valid");
          gen.try(() => gen.assign(valid, (0, codegen_1._)`${regExpCode}(${schemaCode}, ${u}).test(${data})`), () => gen.assign(valid, false));
          cxt.fail$data((0, codegen_1._)`!${valid}`);
        } else {
          const regExp = (0, code_1.usePattern)(cxt, schema);
          cxt.fail$data((0, codegen_1._)`!${regExp}.test(${data})`);
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/validation/limitProperties.js
var require_limitProperties = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/limitProperties.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var error = {
      message({ keyword, schemaCode }) {
        const comp = keyword === "maxProperties" ? "more" : "fewer";
        return (0, codegen_1.str)`must NOT have ${comp} than ${schemaCode} properties`;
      },
      params: ({ schemaCode }) => (0, codegen_1._)`{limit: ${schemaCode}}`
    };
    var def = {
      keyword: ["maxProperties", "minProperties"],
      type: "object",
      schemaType: "number",
      $data: true,
      error,
      code(cxt) {
        const { keyword, data, schemaCode } = cxt;
        const op = keyword === "maxProperties" ? codegen_1.operators.GT : codegen_1.operators.LT;
        cxt.fail$data((0, codegen_1._)`Object.keys(${data}).length ${op} ${schemaCode}`);
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/validation/required.js
var require_required = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/required.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var code_1 = require_code2();
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var error = {
      message: ({ params: { missingProperty } }) => (0, codegen_1.str)`must have required property '${missingProperty}'`,
      params: ({ params: { missingProperty } }) => (0, codegen_1._)`{missingProperty: ${missingProperty}}`
    };
    var def = {
      keyword: "required",
      type: "object",
      schemaType: "array",
      $data: true,
      error,
      code(cxt) {
        const { gen, schema, schemaCode, data, $data, it } = cxt;
        const { opts } = it;
        if (!$data && schema.length === 0)
          return;
        const useLoop = schema.length >= opts.loopRequired;
        if (it.allErrors)
          allErrorsMode();
        else
          exitOnErrorMode();
        if (opts.strictRequired) {
          const props = cxt.parentSchema.properties;
          const { definedProperties } = cxt.it;
          for (const requiredKey of schema) {
            if ((props === null || props === void 0 ? void 0 : props[requiredKey]) === void 0 && !definedProperties.has(requiredKey)) {
              const schemaPath = it.schemaEnv.baseId + it.errSchemaPath;
              const msg = `required property "${requiredKey}" is not defined at "${schemaPath}" (strictRequired)`;
              (0, util_1.checkStrictMode)(it, msg, it.opts.strictRequired);
            }
          }
        }
        function allErrorsMode() {
          if (useLoop || $data) {
            cxt.block$data(codegen_1.nil, loopAllRequired);
          } else {
            for (const prop of schema) {
              (0, code_1.checkReportMissingProp)(cxt, prop);
            }
          }
        }
        function exitOnErrorMode() {
          const missing = gen.let("missing");
          if (useLoop || $data) {
            const valid = gen.let("valid", true);
            cxt.block$data(valid, () => loopUntilMissing(missing, valid));
            cxt.ok(valid);
          } else {
            gen.if((0, code_1.checkMissingProp)(cxt, schema, missing));
            (0, code_1.reportMissingProp)(cxt, missing);
            gen.else();
          }
        }
        function loopAllRequired() {
          gen.forOf("prop", schemaCode, (prop) => {
            cxt.setParams({ missingProperty: prop });
            gen.if((0, code_1.noPropertyInData)(gen, data, prop, opts.ownProperties), () => cxt.error());
          });
        }
        function loopUntilMissing(missing, valid) {
          cxt.setParams({ missingProperty: missing });
          gen.forOf(missing, schemaCode, () => {
            gen.assign(valid, (0, code_1.propertyInData)(gen, data, missing, opts.ownProperties));
            gen.if((0, codegen_1.not)(valid), () => {
              cxt.error();
              gen.break();
            });
          }, codegen_1.nil);
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/validation/limitItems.js
var require_limitItems = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/limitItems.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var error = {
      message({ keyword, schemaCode }) {
        const comp = keyword === "maxItems" ? "more" : "fewer";
        return (0, codegen_1.str)`must NOT have ${comp} than ${schemaCode} items`;
      },
      params: ({ schemaCode }) => (0, codegen_1._)`{limit: ${schemaCode}}`
    };
    var def = {
      keyword: ["maxItems", "minItems"],
      type: "array",
      schemaType: "number",
      $data: true,
      error,
      code(cxt) {
        const { keyword, data, schemaCode } = cxt;
        const op = keyword === "maxItems" ? codegen_1.operators.GT : codegen_1.operators.LT;
        cxt.fail$data((0, codegen_1._)`${data}.length ${op} ${schemaCode}`);
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/runtime/equal.js
var require_equal = __commonJS({
  "node_modules/ajv/dist/runtime/equal.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var equal = require_fast_deep_equal();
    equal.code = 'require("ajv/dist/runtime/equal").default';
    exports.default = equal;
  }
});

// node_modules/ajv/dist/vocabularies/validation/uniqueItems.js
var require_uniqueItems = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/uniqueItems.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var dataType_1 = require_dataType();
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var equal_1 = require_equal();
    var error = {
      message: ({ params: { i, j } }) => (0, codegen_1.str)`must NOT have duplicate items (items ## ${j} and ${i} are identical)`,
      params: ({ params: { i, j } }) => (0, codegen_1._)`{i: ${i}, j: ${j}}`
    };
    var def = {
      keyword: "uniqueItems",
      type: "array",
      schemaType: "boolean",
      $data: true,
      error,
      code(cxt) {
        const { gen, data, $data, schema, parentSchema, schemaCode, it } = cxt;
        if (!$data && !schema)
          return;
        const valid = gen.let("valid");
        const itemTypes = parentSchema.items ? (0, dataType_1.getSchemaTypes)(parentSchema.items) : [];
        cxt.block$data(valid, validateUniqueItems, (0, codegen_1._)`${schemaCode} === false`);
        cxt.ok(valid);
        function validateUniqueItems() {
          const i = gen.let("i", (0, codegen_1._)`${data}.length`);
          const j = gen.let("j");
          cxt.setParams({ i, j });
          gen.assign(valid, true);
          gen.if((0, codegen_1._)`${i} > 1`, () => (canOptimize() ? loopN : loopN2)(i, j));
        }
        function canOptimize() {
          return itemTypes.length > 0 && !itemTypes.some((t) => t === "object" || t === "array");
        }
        function loopN(i, j) {
          const item = gen.name("item");
          const wrongType = (0, dataType_1.checkDataTypes)(itemTypes, item, it.opts.strictNumbers, dataType_1.DataType.Wrong);
          const indices = gen.const("indices", (0, codegen_1._)`{}`);
          gen.for((0, codegen_1._)`;${i}--;`, () => {
            gen.let(item, (0, codegen_1._)`${data}[${i}]`);
            gen.if(wrongType, (0, codegen_1._)`continue`);
            if (itemTypes.length > 1)
              gen.if((0, codegen_1._)`typeof ${item} == "string"`, (0, codegen_1._)`${item} += "_"`);
            gen.if((0, codegen_1._)`typeof ${indices}[${item}] == "number"`, () => {
              gen.assign(j, (0, codegen_1._)`${indices}[${item}]`);
              cxt.error();
              gen.assign(valid, false).break();
            }).code((0, codegen_1._)`${indices}[${item}] = ${i}`);
          });
        }
        function loopN2(i, j) {
          const eql = (0, util_1.useFunc)(gen, equal_1.default);
          const outer = gen.name("outer");
          gen.label(outer).for((0, codegen_1._)`;${i}--;`, () => gen.for((0, codegen_1._)`${j} = ${i}; ${j}--;`, () => gen.if((0, codegen_1._)`${eql}(${data}[${i}], ${data}[${j}])`, () => {
            cxt.error();
            gen.assign(valid, false).break(outer);
          })));
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/validation/const.js
var require_const = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/const.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var equal_1 = require_equal();
    var error = {
      message: "must be equal to constant",
      params: ({ schemaCode }) => (0, codegen_1._)`{allowedValue: ${schemaCode}}`
    };
    var def = {
      keyword: "const",
      $data: true,
      error,
      code(cxt) {
        const { gen, data, $data, schemaCode, schema } = cxt;
        if ($data || schema && typeof schema == "object") {
          cxt.fail$data((0, codegen_1._)`!${(0, util_1.useFunc)(gen, equal_1.default)}(${data}, ${schemaCode})`);
        } else {
          cxt.fail((0, codegen_1._)`${schema} !== ${data}`);
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/validation/enum.js
var require_enum = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/enum.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var equal_1 = require_equal();
    var error = {
      message: "must be equal to one of the allowed values",
      params: ({ schemaCode }) => (0, codegen_1._)`{allowedValues: ${schemaCode}}`
    };
    var def = {
      keyword: "enum",
      schemaType: "array",
      $data: true,
      error,
      code(cxt) {
        const { gen, data, $data, schema, schemaCode, it } = cxt;
        if (!$data && schema.length === 0)
          throw new Error("enum must have non-empty array");
        const useLoop = schema.length >= it.opts.loopEnum;
        let eql;
        const getEql = () => eql !== null && eql !== void 0 ? eql : eql = (0, util_1.useFunc)(gen, equal_1.default);
        let valid;
        if (useLoop || $data) {
          valid = gen.let("valid");
          cxt.block$data(valid, loopEnum);
        } else {
          if (!Array.isArray(schema))
            throw new Error("ajv implementation error");
          const vSchema = gen.const("vSchema", schemaCode);
          valid = (0, codegen_1.or)(...schema.map((_x, i) => equalCode(vSchema, i)));
        }
        cxt.pass(valid);
        function loopEnum() {
          gen.assign(valid, false);
          gen.forOf("v", schemaCode, (v) => gen.if((0, codegen_1._)`${getEql()}(${data}, ${v})`, () => gen.assign(valid, true).break()));
        }
        function equalCode(vSchema, i) {
          const sch = schema[i];
          return typeof sch === "object" && sch !== null ? (0, codegen_1._)`${getEql()}(${data}, ${vSchema}[${i}])` : (0, codegen_1._)`${data} === ${sch}`;
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/validation/index.js
var require_validation = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var limitNumber_1 = require_limitNumber();
    var multipleOf_1 = require_multipleOf();
    var limitLength_1 = require_limitLength();
    var pattern_1 = require_pattern();
    var limitProperties_1 = require_limitProperties();
    var required_1 = require_required();
    var limitItems_1 = require_limitItems();
    var uniqueItems_1 = require_uniqueItems();
    var const_1 = require_const();
    var enum_1 = require_enum();
    var validation = [
      // number
      limitNumber_1.default,
      multipleOf_1.default,
      // string
      limitLength_1.default,
      pattern_1.default,
      // object
      limitProperties_1.default,
      required_1.default,
      // array
      limitItems_1.default,
      uniqueItems_1.default,
      // any
      { keyword: "type", schemaType: ["string", "array"] },
      { keyword: "nullable", schemaType: "boolean" },
      const_1.default,
      enum_1.default
    ];
    exports.default = validation;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/additionalItems.js
var require_additionalItems = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/additionalItems.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateAdditionalItems = void 0;
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var error = {
      message: ({ params: { len } }) => (0, codegen_1.str)`must NOT have more than ${len} items`,
      params: ({ params: { len } }) => (0, codegen_1._)`{limit: ${len}}`
    };
    var def = {
      keyword: "additionalItems",
      type: "array",
      schemaType: ["boolean", "object"],
      before: "uniqueItems",
      error,
      code(cxt) {
        const { parentSchema, it } = cxt;
        const { items } = parentSchema;
        if (!Array.isArray(items)) {
          (0, util_1.checkStrictMode)(it, '"additionalItems" is ignored when "items" is not an array of schemas');
          return;
        }
        validateAdditionalItems(cxt, items);
      }
    };
    function validateAdditionalItems(cxt, items) {
      const { gen, schema, data, keyword, it } = cxt;
      it.items = true;
      const len = gen.const("len", (0, codegen_1._)`${data}.length`);
      if (schema === false) {
        cxt.setParams({ len: items.length });
        cxt.pass((0, codegen_1._)`${len} <= ${items.length}`);
      } else if (typeof schema == "object" && !(0, util_1.alwaysValidSchema)(it, schema)) {
        const valid = gen.var("valid", (0, codegen_1._)`${len} <= ${items.length}`);
        gen.if((0, codegen_1.not)(valid), () => validateItems(valid));
        cxt.ok(valid);
      }
      function validateItems(valid) {
        gen.forRange("i", items.length, len, (i) => {
          cxt.subschema({ keyword, dataProp: i, dataPropType: util_1.Type.Num }, valid);
          if (!it.allErrors)
            gen.if((0, codegen_1.not)(valid), () => gen.break());
        });
      }
    }
    exports.validateAdditionalItems = validateAdditionalItems;
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/items.js
var require_items = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/items.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateTuple = void 0;
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var code_1 = require_code2();
    var def = {
      keyword: "items",
      type: "array",
      schemaType: ["object", "array", "boolean"],
      before: "uniqueItems",
      code(cxt) {
        const { schema, it } = cxt;
        if (Array.isArray(schema))
          return validateTuple(cxt, "additionalItems", schema);
        it.items = true;
        if ((0, util_1.alwaysValidSchema)(it, schema))
          return;
        cxt.ok((0, code_1.validateArray)(cxt));
      }
    };
    function validateTuple(cxt, extraItems, schArr = cxt.schema) {
      const { gen, parentSchema, data, keyword, it } = cxt;
      checkStrictTuple(parentSchema);
      if (it.opts.unevaluated && schArr.length && it.items !== true) {
        it.items = util_1.mergeEvaluated.items(gen, schArr.length, it.items);
      }
      const valid = gen.name("valid");
      const len = gen.const("len", (0, codegen_1._)`${data}.length`);
      schArr.forEach((sch, i) => {
        if ((0, util_1.alwaysValidSchema)(it, sch))
          return;
        gen.if((0, codegen_1._)`${len} > ${i}`, () => cxt.subschema({
          keyword,
          schemaProp: i,
          dataProp: i
        }, valid));
        cxt.ok(valid);
      });
      function checkStrictTuple(sch) {
        const { opts, errSchemaPath } = it;
        const l = schArr.length;
        const fullTuple = l === sch.minItems && (l === sch.maxItems || sch[extraItems] === false);
        if (opts.strictTuples && !fullTuple) {
          const msg = `"${keyword}" is ${l}-tuple, but minItems or maxItems/${extraItems} are not specified or different at path "${errSchemaPath}"`;
          (0, util_1.checkStrictMode)(it, msg, opts.strictTuples);
        }
      }
    }
    exports.validateTuple = validateTuple;
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/prefixItems.js
var require_prefixItems = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/prefixItems.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var items_1 = require_items();
    var def = {
      keyword: "prefixItems",
      type: "array",
      schemaType: ["array"],
      before: "uniqueItems",
      code: (cxt) => (0, items_1.validateTuple)(cxt, "items")
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/items2020.js
var require_items2020 = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/items2020.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var code_1 = require_code2();
    var additionalItems_1 = require_additionalItems();
    var error = {
      message: ({ params: { len } }) => (0, codegen_1.str)`must NOT have more than ${len} items`,
      params: ({ params: { len } }) => (0, codegen_1._)`{limit: ${len}}`
    };
    var def = {
      keyword: "items",
      type: "array",
      schemaType: ["object", "boolean"],
      before: "uniqueItems",
      error,
      code(cxt) {
        const { schema, parentSchema, it } = cxt;
        const { prefixItems } = parentSchema;
        it.items = true;
        if ((0, util_1.alwaysValidSchema)(it, schema))
          return;
        if (prefixItems)
          (0, additionalItems_1.validateAdditionalItems)(cxt, prefixItems);
        else
          cxt.ok((0, code_1.validateArray)(cxt));
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/contains.js
var require_contains = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/contains.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var error = {
      message: ({ params: { min, max } }) => max === void 0 ? (0, codegen_1.str)`must contain at least ${min} valid item(s)` : (0, codegen_1.str)`must contain at least ${min} and no more than ${max} valid item(s)`,
      params: ({ params: { min, max } }) => max === void 0 ? (0, codegen_1._)`{minContains: ${min}}` : (0, codegen_1._)`{minContains: ${min}, maxContains: ${max}}`
    };
    var def = {
      keyword: "contains",
      type: "array",
      schemaType: ["object", "boolean"],
      before: "uniqueItems",
      trackErrors: true,
      error,
      code(cxt) {
        const { gen, schema, parentSchema, data, it } = cxt;
        let min;
        let max;
        const { minContains, maxContains } = parentSchema;
        if (it.opts.next) {
          min = minContains === void 0 ? 1 : minContains;
          max = maxContains;
        } else {
          min = 1;
        }
        const len = gen.const("len", (0, codegen_1._)`${data}.length`);
        cxt.setParams({ min, max });
        if (max === void 0 && min === 0) {
          (0, util_1.checkStrictMode)(it, `"minContains" == 0 without "maxContains": "contains" keyword ignored`);
          return;
        }
        if (max !== void 0 && min > max) {
          (0, util_1.checkStrictMode)(it, `"minContains" > "maxContains" is always invalid`);
          cxt.fail();
          return;
        }
        if ((0, util_1.alwaysValidSchema)(it, schema)) {
          let cond = (0, codegen_1._)`${len} >= ${min}`;
          if (max !== void 0)
            cond = (0, codegen_1._)`${cond} && ${len} <= ${max}`;
          cxt.pass(cond);
          return;
        }
        it.items = true;
        const valid = gen.name("valid");
        if (max === void 0 && min === 1) {
          validateItems(valid, () => gen.if(valid, () => gen.break()));
        } else if (min === 0) {
          gen.let(valid, true);
          if (max !== void 0)
            gen.if((0, codegen_1._)`${data}.length > 0`, validateItemsWithCount);
        } else {
          gen.let(valid, false);
          validateItemsWithCount();
        }
        cxt.result(valid, () => cxt.reset());
        function validateItemsWithCount() {
          const schValid = gen.name("_valid");
          const count = gen.let("count", 0);
          validateItems(schValid, () => gen.if(schValid, () => checkLimits(count)));
        }
        function validateItems(_valid, block) {
          gen.forRange("i", 0, len, (i) => {
            cxt.subschema({
              keyword: "contains",
              dataProp: i,
              dataPropType: util_1.Type.Num,
              compositeRule: true
            }, _valid);
            block();
          });
        }
        function checkLimits(count) {
          gen.code((0, codegen_1._)`${count}++`);
          if (max === void 0) {
            gen.if((0, codegen_1._)`${count} >= ${min}`, () => gen.assign(valid, true).break());
          } else {
            gen.if((0, codegen_1._)`${count} > ${max}`, () => gen.assign(valid, false).break());
            if (min === 1)
              gen.assign(valid, true);
            else
              gen.if((0, codegen_1._)`${count} >= ${min}`, () => gen.assign(valid, true));
          }
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/dependencies.js
var require_dependencies = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/dependencies.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.validateSchemaDeps = exports.validatePropertyDeps = exports.error = void 0;
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var code_1 = require_code2();
    exports.error = {
      message: ({ params: { property, depsCount, deps } }) => {
        const property_ies = depsCount === 1 ? "property" : "properties";
        return (0, codegen_1.str)`must have ${property_ies} ${deps} when property ${property} is present`;
      },
      params: ({ params: { property, depsCount, deps, missingProperty } }) => (0, codegen_1._)`{property: ${property},
    missingProperty: ${missingProperty},
    depsCount: ${depsCount},
    deps: ${deps}}`
      // TODO change to reference
    };
    var def = {
      keyword: "dependencies",
      type: "object",
      schemaType: "object",
      error: exports.error,
      code(cxt) {
        const [propDeps, schDeps] = splitDependencies(cxt);
        validatePropertyDeps(cxt, propDeps);
        validateSchemaDeps(cxt, schDeps);
      }
    };
    function splitDependencies({ schema }) {
      const propertyDeps = {};
      const schemaDeps = {};
      for (const key in schema) {
        if (key === "__proto__")
          continue;
        const deps = Array.isArray(schema[key]) ? propertyDeps : schemaDeps;
        deps[key] = schema[key];
      }
      return [propertyDeps, schemaDeps];
    }
    function validatePropertyDeps(cxt, propertyDeps = cxt.schema) {
      const { gen, data, it } = cxt;
      if (Object.keys(propertyDeps).length === 0)
        return;
      const missing = gen.let("missing");
      for (const prop in propertyDeps) {
        const deps = propertyDeps[prop];
        if (deps.length === 0)
          continue;
        const hasProperty = (0, code_1.propertyInData)(gen, data, prop, it.opts.ownProperties);
        cxt.setParams({
          property: prop,
          depsCount: deps.length,
          deps: deps.join(", ")
        });
        if (it.allErrors) {
          gen.if(hasProperty, () => {
            for (const depProp of deps) {
              (0, code_1.checkReportMissingProp)(cxt, depProp);
            }
          });
        } else {
          gen.if((0, codegen_1._)`${hasProperty} && (${(0, code_1.checkMissingProp)(cxt, deps, missing)})`);
          (0, code_1.reportMissingProp)(cxt, missing);
          gen.else();
        }
      }
    }
    exports.validatePropertyDeps = validatePropertyDeps;
    function validateSchemaDeps(cxt, schemaDeps = cxt.schema) {
      const { gen, data, keyword, it } = cxt;
      const valid = gen.name("valid");
      for (const prop in schemaDeps) {
        if ((0, util_1.alwaysValidSchema)(it, schemaDeps[prop]))
          continue;
        gen.if(
          (0, code_1.propertyInData)(gen, data, prop, it.opts.ownProperties),
          () => {
            const schCxt = cxt.subschema({ keyword, schemaProp: prop }, valid);
            cxt.mergeValidEvaluated(schCxt, valid);
          },
          () => gen.var(valid, true)
          // TODO var
        );
        cxt.ok(valid);
      }
    }
    exports.validateSchemaDeps = validateSchemaDeps;
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/propertyNames.js
var require_propertyNames = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/propertyNames.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var error = {
      message: "property name must be valid",
      params: ({ params }) => (0, codegen_1._)`{propertyName: ${params.propertyName}}`
    };
    var def = {
      keyword: "propertyNames",
      type: "object",
      schemaType: ["object", "boolean"],
      error,
      code(cxt) {
        const { gen, schema, data, it } = cxt;
        if ((0, util_1.alwaysValidSchema)(it, schema))
          return;
        const valid = gen.name("valid");
        gen.forIn("key", data, (key) => {
          cxt.setParams({ propertyName: key });
          cxt.subschema({
            keyword: "propertyNames",
            data: key,
            dataTypes: ["string"],
            propertyName: key,
            compositeRule: true
          }, valid);
          gen.if((0, codegen_1.not)(valid), () => {
            cxt.error(true);
            if (!it.allErrors)
              gen.break();
          });
        });
        cxt.ok(valid);
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/additionalProperties.js
var require_additionalProperties = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/additionalProperties.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var code_1 = require_code2();
    var codegen_1 = require_codegen();
    var names_1 = require_names();
    var util_1 = require_util();
    var error = {
      message: "must NOT have additional properties",
      params: ({ params }) => (0, codegen_1._)`{additionalProperty: ${params.additionalProperty}}`
    };
    var def = {
      keyword: "additionalProperties",
      type: ["object"],
      schemaType: ["boolean", "object"],
      allowUndefined: true,
      trackErrors: true,
      error,
      code(cxt) {
        const { gen, schema, parentSchema, data, errsCount, it } = cxt;
        if (!errsCount)
          throw new Error("ajv implementation error");
        const { allErrors, opts } = it;
        it.props = true;
        if (opts.removeAdditional !== "all" && (0, util_1.alwaysValidSchema)(it, schema))
          return;
        const props = (0, code_1.allSchemaProperties)(parentSchema.properties);
        const patProps = (0, code_1.allSchemaProperties)(parentSchema.patternProperties);
        checkAdditionalProperties();
        cxt.ok((0, codegen_1._)`${errsCount} === ${names_1.default.errors}`);
        function checkAdditionalProperties() {
          gen.forIn("key", data, (key) => {
            if (!props.length && !patProps.length)
              additionalPropertyCode(key);
            else
              gen.if(isAdditional(key), () => additionalPropertyCode(key));
          });
        }
        function isAdditional(key) {
          let definedProp;
          if (props.length > 8) {
            const propsSchema = (0, util_1.schemaRefOrVal)(it, parentSchema.properties, "properties");
            definedProp = (0, code_1.isOwnProperty)(gen, propsSchema, key);
          } else if (props.length) {
            definedProp = (0, codegen_1.or)(...props.map((p) => (0, codegen_1._)`${key} === ${p}`));
          } else {
            definedProp = codegen_1.nil;
          }
          if (patProps.length) {
            definedProp = (0, codegen_1.or)(definedProp, ...patProps.map((p) => (0, codegen_1._)`${(0, code_1.usePattern)(cxt, p)}.test(${key})`));
          }
          return (0, codegen_1.not)(definedProp);
        }
        function deleteAdditional(key) {
          gen.code((0, codegen_1._)`delete ${data}[${key}]`);
        }
        function additionalPropertyCode(key) {
          if (opts.removeAdditional === "all" || opts.removeAdditional && schema === false) {
            deleteAdditional(key);
            return;
          }
          if (schema === false) {
            cxt.setParams({ additionalProperty: key });
            cxt.error();
            if (!allErrors)
              gen.break();
            return;
          }
          if (typeof schema == "object" && !(0, util_1.alwaysValidSchema)(it, schema)) {
            const valid = gen.name("valid");
            if (opts.removeAdditional === "failing") {
              applyAdditionalSchema(key, valid, false);
              gen.if((0, codegen_1.not)(valid), () => {
                cxt.reset();
                deleteAdditional(key);
              });
            } else {
              applyAdditionalSchema(key, valid);
              if (!allErrors)
                gen.if((0, codegen_1.not)(valid), () => gen.break());
            }
          }
        }
        function applyAdditionalSchema(key, valid, errors) {
          const subschema = {
            keyword: "additionalProperties",
            dataProp: key,
            dataPropType: util_1.Type.Str
          };
          if (errors === false) {
            Object.assign(subschema, {
              compositeRule: true,
              createErrors: false,
              allErrors: false
            });
          }
          cxt.subschema(subschema, valid);
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/properties.js
var require_properties = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/properties.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var validate_1 = require_validate();
    var code_1 = require_code2();
    var util_1 = require_util();
    var additionalProperties_1 = require_additionalProperties();
    var def = {
      keyword: "properties",
      type: "object",
      schemaType: "object",
      code(cxt) {
        const { gen, schema, parentSchema, data, it } = cxt;
        if (it.opts.removeAdditional === "all" && parentSchema.additionalProperties === void 0) {
          additionalProperties_1.default.code(new validate_1.KeywordCxt(it, additionalProperties_1.default, "additionalProperties"));
        }
        const allProps = (0, code_1.allSchemaProperties)(schema);
        for (const prop of allProps) {
          it.definedProperties.add(prop);
        }
        if (it.opts.unevaluated && allProps.length && it.props !== true) {
          it.props = util_1.mergeEvaluated.props(gen, (0, util_1.toHash)(allProps), it.props);
        }
        const properties = allProps.filter((p) => !(0, util_1.alwaysValidSchema)(it, schema[p]));
        if (properties.length === 0)
          return;
        const valid = gen.name("valid");
        for (const prop of properties) {
          if (hasDefault(prop)) {
            applyPropertySchema(prop);
          } else {
            gen.if((0, code_1.propertyInData)(gen, data, prop, it.opts.ownProperties));
            applyPropertySchema(prop);
            if (!it.allErrors)
              gen.else().var(valid, true);
            gen.endIf();
          }
          cxt.it.definedProperties.add(prop);
          cxt.ok(valid);
        }
        function hasDefault(prop) {
          return it.opts.useDefaults && !it.compositeRule && schema[prop].default !== void 0;
        }
        function applyPropertySchema(prop) {
          cxt.subschema({
            keyword: "properties",
            schemaProp: prop,
            dataProp: prop
          }, valid);
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/patternProperties.js
var require_patternProperties = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/patternProperties.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var code_1 = require_code2();
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var util_2 = require_util();
    var def = {
      keyword: "patternProperties",
      type: "object",
      schemaType: "object",
      code(cxt) {
        const { gen, schema, data, parentSchema, it } = cxt;
        const { opts } = it;
        const patterns = (0, code_1.allSchemaProperties)(schema);
        const alwaysValidPatterns = patterns.filter((p) => (0, util_1.alwaysValidSchema)(it, schema[p]));
        if (patterns.length === 0 || alwaysValidPatterns.length === patterns.length && (!it.opts.unevaluated || it.props === true)) {
          return;
        }
        const checkProperties = opts.strictSchema && !opts.allowMatchingProperties && parentSchema.properties;
        const valid = gen.name("valid");
        if (it.props !== true && !(it.props instanceof codegen_1.Name)) {
          it.props = (0, util_2.evaluatedPropsToName)(gen, it.props);
        }
        const { props } = it;
        validatePatternProperties();
        function validatePatternProperties() {
          for (const pat of patterns) {
            if (checkProperties)
              checkMatchingProperties(pat);
            if (it.allErrors) {
              validateProperties(pat);
            } else {
              gen.var(valid, true);
              validateProperties(pat);
              gen.if(valid);
            }
          }
        }
        function checkMatchingProperties(pat) {
          for (const prop in checkProperties) {
            if (new RegExp(pat).test(prop)) {
              (0, util_1.checkStrictMode)(it, `property ${prop} matches pattern ${pat} (use allowMatchingProperties)`);
            }
          }
        }
        function validateProperties(pat) {
          gen.forIn("key", data, (key) => {
            gen.if((0, codegen_1._)`${(0, code_1.usePattern)(cxt, pat)}.test(${key})`, () => {
              const alwaysValid = alwaysValidPatterns.includes(pat);
              if (!alwaysValid) {
                cxt.subschema({
                  keyword: "patternProperties",
                  schemaProp: pat,
                  dataProp: key,
                  dataPropType: util_2.Type.Str
                }, valid);
              }
              if (it.opts.unevaluated && props !== true) {
                gen.assign((0, codegen_1._)`${props}[${key}]`, true);
              } else if (!alwaysValid && !it.allErrors) {
                gen.if((0, codegen_1.not)(valid), () => gen.break());
              }
            });
          });
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/not.js
var require_not = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/not.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var util_1 = require_util();
    var def = {
      keyword: "not",
      schemaType: ["object", "boolean"],
      trackErrors: true,
      code(cxt) {
        const { gen, schema, it } = cxt;
        if ((0, util_1.alwaysValidSchema)(it, schema)) {
          cxt.fail();
          return;
        }
        const valid = gen.name("valid");
        cxt.subschema({
          keyword: "not",
          compositeRule: true,
          createErrors: false,
          allErrors: false
        }, valid);
        cxt.failResult(valid, () => cxt.reset(), () => cxt.error());
      },
      error: { message: "must NOT be valid" }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/anyOf.js
var require_anyOf = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/anyOf.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var code_1 = require_code2();
    var def = {
      keyword: "anyOf",
      schemaType: "array",
      trackErrors: true,
      code: code_1.validateUnion,
      error: { message: "must match a schema in anyOf" }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/oneOf.js
var require_oneOf = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/oneOf.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var error = {
      message: "must match exactly one schema in oneOf",
      params: ({ params }) => (0, codegen_1._)`{passingSchemas: ${params.passing}}`
    };
    var def = {
      keyword: "oneOf",
      schemaType: "array",
      trackErrors: true,
      error,
      code(cxt) {
        const { gen, schema, parentSchema, it } = cxt;
        if (!Array.isArray(schema))
          throw new Error("ajv implementation error");
        if (it.opts.discriminator && parentSchema.discriminator)
          return;
        const schArr = schema;
        const valid = gen.let("valid", false);
        const passing = gen.let("passing", null);
        const schValid = gen.name("_valid");
        cxt.setParams({ passing });
        gen.block(validateOneOf);
        cxt.result(valid, () => cxt.reset(), () => cxt.error(true));
        function validateOneOf() {
          schArr.forEach((sch, i) => {
            let schCxt;
            if ((0, util_1.alwaysValidSchema)(it, sch)) {
              gen.var(schValid, true);
            } else {
              schCxt = cxt.subschema({
                keyword: "oneOf",
                schemaProp: i,
                compositeRule: true
              }, schValid);
            }
            if (i > 0) {
              gen.if((0, codegen_1._)`${schValid} && ${valid}`).assign(valid, false).assign(passing, (0, codegen_1._)`[${passing}, ${i}]`).else();
            }
            gen.if(schValid, () => {
              gen.assign(valid, true);
              gen.assign(passing, i);
              if (schCxt)
                cxt.mergeEvaluated(schCxt, codegen_1.Name);
            });
          });
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/allOf.js
var require_allOf = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/allOf.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var util_1 = require_util();
    var def = {
      keyword: "allOf",
      schemaType: "array",
      code(cxt) {
        const { gen, schema, it } = cxt;
        if (!Array.isArray(schema))
          throw new Error("ajv implementation error");
        const valid = gen.name("valid");
        schema.forEach((sch, i) => {
          if ((0, util_1.alwaysValidSchema)(it, sch))
            return;
          const schCxt = cxt.subschema({ keyword: "allOf", schemaProp: i }, valid);
          cxt.ok(valid);
          cxt.mergeEvaluated(schCxt);
        });
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/if.js
var require_if = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/if.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var error = {
      message: ({ params }) => (0, codegen_1.str)`must match "${params.ifClause}" schema`,
      params: ({ params }) => (0, codegen_1._)`{failingKeyword: ${params.ifClause}}`
    };
    var def = {
      keyword: "if",
      schemaType: ["object", "boolean"],
      trackErrors: true,
      error,
      code(cxt) {
        const { gen, parentSchema, it } = cxt;
        if (parentSchema.then === void 0 && parentSchema.else === void 0) {
          (0, util_1.checkStrictMode)(it, '"if" without "then" and "else" is ignored');
        }
        const hasThen = hasSchema(it, "then");
        const hasElse = hasSchema(it, "else");
        if (!hasThen && !hasElse)
          return;
        const valid = gen.let("valid", true);
        const schValid = gen.name("_valid");
        validateIf();
        cxt.reset();
        if (hasThen && hasElse) {
          const ifClause = gen.let("ifClause");
          cxt.setParams({ ifClause });
          gen.if(schValid, validateClause("then", ifClause), validateClause("else", ifClause));
        } else if (hasThen) {
          gen.if(schValid, validateClause("then"));
        } else {
          gen.if((0, codegen_1.not)(schValid), validateClause("else"));
        }
        cxt.pass(valid, () => cxt.error(true));
        function validateIf() {
          const schCxt = cxt.subschema({
            keyword: "if",
            compositeRule: true,
            createErrors: false,
            allErrors: false
          }, schValid);
          cxt.mergeEvaluated(schCxt);
        }
        function validateClause(keyword, ifClause) {
          return () => {
            const schCxt = cxt.subschema({ keyword }, schValid);
            gen.assign(valid, schValid);
            cxt.mergeValidEvaluated(schCxt, valid);
            if (ifClause)
              gen.assign(ifClause, (0, codegen_1._)`${keyword}`);
            else
              cxt.setParams({ ifClause: keyword });
          };
        }
      }
    };
    function hasSchema(it, keyword) {
      const schema = it.schema[keyword];
      return schema !== void 0 && !(0, util_1.alwaysValidSchema)(it, schema);
    }
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/thenElse.js
var require_thenElse = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/thenElse.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var util_1 = require_util();
    var def = {
      keyword: ["then", "else"],
      schemaType: ["object", "boolean"],
      code({ keyword, parentSchema, it }) {
        if (parentSchema.if === void 0)
          (0, util_1.checkStrictMode)(it, `"${keyword}" without "if" is ignored`);
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/index.js
var require_applicator = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var additionalItems_1 = require_additionalItems();
    var prefixItems_1 = require_prefixItems();
    var items_1 = require_items();
    var items2020_1 = require_items2020();
    var contains_1 = require_contains();
    var dependencies_1 = require_dependencies();
    var propertyNames_1 = require_propertyNames();
    var additionalProperties_1 = require_additionalProperties();
    var properties_1 = require_properties();
    var patternProperties_1 = require_patternProperties();
    var not_1 = require_not();
    var anyOf_1 = require_anyOf();
    var oneOf_1 = require_oneOf();
    var allOf_1 = require_allOf();
    var if_1 = require_if();
    var thenElse_1 = require_thenElse();
    function getApplicator(draft2020 = false) {
      const applicator = [
        // any
        not_1.default,
        anyOf_1.default,
        oneOf_1.default,
        allOf_1.default,
        if_1.default,
        thenElse_1.default,
        // object
        propertyNames_1.default,
        additionalProperties_1.default,
        dependencies_1.default,
        properties_1.default,
        patternProperties_1.default
      ];
      if (draft2020)
        applicator.push(prefixItems_1.default, items2020_1.default);
      else
        applicator.push(additionalItems_1.default, items_1.default);
      applicator.push(contains_1.default);
      return applicator;
    }
    exports.default = getApplicator;
  }
});

// node_modules/ajv/dist/vocabularies/dynamic/dynamicAnchor.js
var require_dynamicAnchor = __commonJS({
  "node_modules/ajv/dist/vocabularies/dynamic/dynamicAnchor.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.dynamicAnchor = void 0;
    var codegen_1 = require_codegen();
    var names_1 = require_names();
    var compile_1 = require_compile();
    var ref_1 = require_ref();
    var def = {
      keyword: "$dynamicAnchor",
      schemaType: "string",
      code: (cxt) => dynamicAnchor(cxt, cxt.schema)
    };
    function dynamicAnchor(cxt, anchor) {
      const { gen, it } = cxt;
      it.schemaEnv.root.dynamicAnchors[anchor] = true;
      const v = (0, codegen_1._)`${names_1.default.dynamicAnchors}${(0, codegen_1.getProperty)(anchor)}`;
      const validate = it.errSchemaPath === "#" ? it.validateName : _getValidate(cxt);
      gen.if((0, codegen_1._)`!${v}`, () => gen.assign(v, validate));
    }
    exports.dynamicAnchor = dynamicAnchor;
    function _getValidate(cxt) {
      const { schemaEnv, schema, self } = cxt.it;
      const { root, baseId, localRefs, meta } = schemaEnv.root;
      const { schemaId } = self.opts;
      const sch = new compile_1.SchemaEnv({ schema, schemaId, root, baseId, localRefs, meta });
      compile_1.compileSchema.call(self, sch);
      return (0, ref_1.getValidate)(cxt, sch);
    }
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/dynamic/dynamicRef.js
var require_dynamicRef = __commonJS({
  "node_modules/ajv/dist/vocabularies/dynamic/dynamicRef.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.dynamicRef = void 0;
    var codegen_1 = require_codegen();
    var names_1 = require_names();
    var ref_1 = require_ref();
    var def = {
      keyword: "$dynamicRef",
      schemaType: "string",
      code: (cxt) => dynamicRef(cxt, cxt.schema)
    };
    function dynamicRef(cxt, ref) {
      const { gen, keyword, it } = cxt;
      if (ref[0] !== "#")
        throw new Error(`"${keyword}" only supports hash fragment reference`);
      const anchor = ref.slice(1);
      if (it.allErrors) {
        _dynamicRef();
      } else {
        const valid = gen.let("valid", false);
        _dynamicRef(valid);
        cxt.ok(valid);
      }
      function _dynamicRef(valid) {
        if (it.schemaEnv.root.dynamicAnchors[anchor]) {
          const v = gen.let("_v", (0, codegen_1._)`${names_1.default.dynamicAnchors}${(0, codegen_1.getProperty)(anchor)}`);
          gen.if(v, _callRef(v, valid), _callRef(it.validateName, valid));
        } else {
          _callRef(it.validateName, valid)();
        }
      }
      function _callRef(validate, valid) {
        return valid ? () => gen.block(() => {
          (0, ref_1.callRef)(cxt, validate);
          gen.let(valid, true);
        }) : () => (0, ref_1.callRef)(cxt, validate);
      }
    }
    exports.dynamicRef = dynamicRef;
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/dynamic/recursiveAnchor.js
var require_recursiveAnchor = __commonJS({
  "node_modules/ajv/dist/vocabularies/dynamic/recursiveAnchor.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var dynamicAnchor_1 = require_dynamicAnchor();
    var util_1 = require_util();
    var def = {
      keyword: "$recursiveAnchor",
      schemaType: "boolean",
      code(cxt) {
        if (cxt.schema)
          (0, dynamicAnchor_1.dynamicAnchor)(cxt, "");
        else
          (0, util_1.checkStrictMode)(cxt.it, "$recursiveAnchor: false is ignored");
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/dynamic/recursiveRef.js
var require_recursiveRef = __commonJS({
  "node_modules/ajv/dist/vocabularies/dynamic/recursiveRef.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var dynamicRef_1 = require_dynamicRef();
    var def = {
      keyword: "$recursiveRef",
      schemaType: "string",
      code: (cxt) => (0, dynamicRef_1.dynamicRef)(cxt, cxt.schema)
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/dynamic/index.js
var require_dynamic = __commonJS({
  "node_modules/ajv/dist/vocabularies/dynamic/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var dynamicAnchor_1 = require_dynamicAnchor();
    var dynamicRef_1 = require_dynamicRef();
    var recursiveAnchor_1 = require_recursiveAnchor();
    var recursiveRef_1 = require_recursiveRef();
    var dynamic = [dynamicAnchor_1.default, dynamicRef_1.default, recursiveAnchor_1.default, recursiveRef_1.default];
    exports.default = dynamic;
  }
});

// node_modules/ajv/dist/vocabularies/validation/dependentRequired.js
var require_dependentRequired = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/dependentRequired.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var dependencies_1 = require_dependencies();
    var def = {
      keyword: "dependentRequired",
      type: "object",
      schemaType: "object",
      error: dependencies_1.error,
      code: (cxt) => (0, dependencies_1.validatePropertyDeps)(cxt)
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/applicator/dependentSchemas.js
var require_dependentSchemas = __commonJS({
  "node_modules/ajv/dist/vocabularies/applicator/dependentSchemas.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var dependencies_1 = require_dependencies();
    var def = {
      keyword: "dependentSchemas",
      type: "object",
      schemaType: "object",
      code: (cxt) => (0, dependencies_1.validateSchemaDeps)(cxt)
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/validation/limitContains.js
var require_limitContains = __commonJS({
  "node_modules/ajv/dist/vocabularies/validation/limitContains.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var util_1 = require_util();
    var def = {
      keyword: ["maxContains", "minContains"],
      type: "array",
      schemaType: "number",
      code({ keyword, parentSchema, it }) {
        if (parentSchema.contains === void 0) {
          (0, util_1.checkStrictMode)(it, `"${keyword}" without "contains" is ignored`);
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/next.js
var require_next = __commonJS({
  "node_modules/ajv/dist/vocabularies/next.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var dependentRequired_1 = require_dependentRequired();
    var dependentSchemas_1 = require_dependentSchemas();
    var limitContains_1 = require_limitContains();
    var next = [dependentRequired_1.default, dependentSchemas_1.default, limitContains_1.default];
    exports.default = next;
  }
});

// node_modules/ajv/dist/vocabularies/unevaluated/unevaluatedProperties.js
var require_unevaluatedProperties = __commonJS({
  "node_modules/ajv/dist/vocabularies/unevaluated/unevaluatedProperties.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var names_1 = require_names();
    var error = {
      message: "must NOT have unevaluated properties",
      params: ({ params }) => (0, codegen_1._)`{unevaluatedProperty: ${params.unevaluatedProperty}}`
    };
    var def = {
      keyword: "unevaluatedProperties",
      type: "object",
      schemaType: ["boolean", "object"],
      trackErrors: true,
      error,
      code(cxt) {
        const { gen, schema, data, errsCount, it } = cxt;
        if (!errsCount)
          throw new Error("ajv implementation error");
        const { allErrors, props } = it;
        if (props instanceof codegen_1.Name) {
          gen.if((0, codegen_1._)`${props} !== true`, () => gen.forIn("key", data, (key) => gen.if(unevaluatedDynamic(props, key), () => unevaluatedPropCode(key))));
        } else if (props !== true) {
          gen.forIn("key", data, (key) => props === void 0 ? unevaluatedPropCode(key) : gen.if(unevaluatedStatic(props, key), () => unevaluatedPropCode(key)));
        }
        it.props = true;
        cxt.ok((0, codegen_1._)`${errsCount} === ${names_1.default.errors}`);
        function unevaluatedPropCode(key) {
          if (schema === false) {
            cxt.setParams({ unevaluatedProperty: key });
            cxt.error();
            if (!allErrors)
              gen.break();
            return;
          }
          if (!(0, util_1.alwaysValidSchema)(it, schema)) {
            const valid = gen.name("valid");
            cxt.subschema({
              keyword: "unevaluatedProperties",
              dataProp: key,
              dataPropType: util_1.Type.Str
            }, valid);
            if (!allErrors)
              gen.if((0, codegen_1.not)(valid), () => gen.break());
          }
        }
        function unevaluatedDynamic(evaluatedProps, key) {
          return (0, codegen_1._)`!${evaluatedProps} || !${evaluatedProps}[${key}]`;
        }
        function unevaluatedStatic(evaluatedProps, key) {
          const ps = [];
          for (const p in evaluatedProps) {
            if (evaluatedProps[p] === true)
              ps.push((0, codegen_1._)`${key} !== ${p}`);
          }
          return (0, codegen_1.and)(...ps);
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/unevaluated/unevaluatedItems.js
var require_unevaluatedItems = __commonJS({
  "node_modules/ajv/dist/vocabularies/unevaluated/unevaluatedItems.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var util_1 = require_util();
    var error = {
      message: ({ params: { len } }) => (0, codegen_1.str)`must NOT have more than ${len} items`,
      params: ({ params: { len } }) => (0, codegen_1._)`{limit: ${len}}`
    };
    var def = {
      keyword: "unevaluatedItems",
      type: "array",
      schemaType: ["boolean", "object"],
      error,
      code(cxt) {
        const { gen, schema, data, it } = cxt;
        const items = it.items || 0;
        if (items === true)
          return;
        const len = gen.const("len", (0, codegen_1._)`${data}.length`);
        if (schema === false) {
          cxt.setParams({ len: items });
          cxt.fail((0, codegen_1._)`${len} > ${items}`);
        } else if (typeof schema == "object" && !(0, util_1.alwaysValidSchema)(it, schema)) {
          const valid = gen.var("valid", (0, codegen_1._)`${len} <= ${items}`);
          gen.if((0, codegen_1.not)(valid), () => validateItems(valid, items));
          cxt.ok(valid);
        }
        it.items = true;
        function validateItems(valid, from) {
          gen.forRange("i", from, len, (i) => {
            cxt.subschema({ keyword: "unevaluatedItems", dataProp: i, dataPropType: util_1.Type.Num }, valid);
            if (!it.allErrors)
              gen.if((0, codegen_1.not)(valid), () => gen.break());
          });
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/unevaluated/index.js
var require_unevaluated = __commonJS({
  "node_modules/ajv/dist/vocabularies/unevaluated/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var unevaluatedProperties_1 = require_unevaluatedProperties();
    var unevaluatedItems_1 = require_unevaluatedItems();
    var unevaluated = [unevaluatedProperties_1.default, unevaluatedItems_1.default];
    exports.default = unevaluated;
  }
});

// node_modules/ajv/dist/vocabularies/format/format.js
var require_format = __commonJS({
  "node_modules/ajv/dist/vocabularies/format/format.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var error = {
      message: ({ schemaCode }) => (0, codegen_1.str)`must match format "${schemaCode}"`,
      params: ({ schemaCode }) => (0, codegen_1._)`{format: ${schemaCode}}`
    };
    var def = {
      keyword: "format",
      type: ["number", "string"],
      schemaType: "string",
      $data: true,
      error,
      code(cxt, ruleType) {
        const { gen, data, $data, schema, schemaCode, it } = cxt;
        const { opts, errSchemaPath, schemaEnv, self } = it;
        if (!opts.validateFormats)
          return;
        if ($data)
          validate$DataFormat();
        else
          validateFormat();
        function validate$DataFormat() {
          const fmts = gen.scopeValue("formats", {
            ref: self.formats,
            code: opts.code.formats
          });
          const fDef = gen.const("fDef", (0, codegen_1._)`${fmts}[${schemaCode}]`);
          const fType = gen.let("fType");
          const format = gen.let("format");
          gen.if((0, codegen_1._)`typeof ${fDef} == "object" && !(${fDef} instanceof RegExp)`, () => gen.assign(fType, (0, codegen_1._)`${fDef}.type || "string"`).assign(format, (0, codegen_1._)`${fDef}.validate`), () => gen.assign(fType, (0, codegen_1._)`"string"`).assign(format, fDef));
          cxt.fail$data((0, codegen_1.or)(unknownFmt(), invalidFmt()));
          function unknownFmt() {
            if (opts.strictSchema === false)
              return codegen_1.nil;
            return (0, codegen_1._)`${schemaCode} && !${format}`;
          }
          function invalidFmt() {
            const callFormat = schemaEnv.$async ? (0, codegen_1._)`(${fDef}.async ? await ${format}(${data}) : ${format}(${data}))` : (0, codegen_1._)`${format}(${data})`;
            const validData = (0, codegen_1._)`(typeof ${format} == "function" ? ${callFormat} : ${format}.test(${data}))`;
            return (0, codegen_1._)`${format} && ${format} !== true && ${fType} === ${ruleType} && !${validData}`;
          }
        }
        function validateFormat() {
          const formatDef = self.formats[schema];
          if (!formatDef) {
            unknownFormat();
            return;
          }
          if (formatDef === true)
            return;
          const [fmtType, format, fmtRef] = getFormat(formatDef);
          if (fmtType === ruleType)
            cxt.pass(validCondition());
          function unknownFormat() {
            if (opts.strictSchema === false) {
              self.logger.warn(unknownMsg());
              return;
            }
            throw new Error(unknownMsg());
            function unknownMsg() {
              return `unknown format "${schema}" ignored in schema at path "${errSchemaPath}"`;
            }
          }
          function getFormat(fmtDef) {
            const code = fmtDef instanceof RegExp ? (0, codegen_1.regexpCode)(fmtDef) : opts.code.formats ? (0, codegen_1._)`${opts.code.formats}${(0, codegen_1.getProperty)(schema)}` : void 0;
            const fmt = gen.scopeValue("formats", { key: schema, ref: fmtDef, code });
            if (typeof fmtDef == "object" && !(fmtDef instanceof RegExp)) {
              return [fmtDef.type || "string", fmtDef.validate, (0, codegen_1._)`${fmt}.validate`];
            }
            return ["string", fmtDef, fmt];
          }
          function validCondition() {
            if (typeof formatDef == "object" && !(formatDef instanceof RegExp) && formatDef.async) {
              if (!schemaEnv.$async)
                throw new Error("async format in sync schema");
              return (0, codegen_1._)`await ${fmtRef}(${data})`;
            }
            return typeof format == "function" ? (0, codegen_1._)`${fmtRef}(${data})` : (0, codegen_1._)`${fmtRef}.test(${data})`;
          }
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/vocabularies/format/index.js
var require_format2 = __commonJS({
  "node_modules/ajv/dist/vocabularies/format/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var format_1 = require_format();
    var format = [format_1.default];
    exports.default = format;
  }
});

// node_modules/ajv/dist/vocabularies/metadata.js
var require_metadata = __commonJS({
  "node_modules/ajv/dist/vocabularies/metadata.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.contentVocabulary = exports.metadataVocabulary = void 0;
    exports.metadataVocabulary = [
      "title",
      "description",
      "default",
      "deprecated",
      "readOnly",
      "writeOnly",
      "examples"
    ];
    exports.contentVocabulary = [
      "contentMediaType",
      "contentEncoding",
      "contentSchema"
    ];
  }
});

// node_modules/ajv/dist/vocabularies/draft2020.js
var require_draft2020 = __commonJS({
  "node_modules/ajv/dist/vocabularies/draft2020.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var core_1 = require_core2();
    var validation_1 = require_validation();
    var applicator_1 = require_applicator();
    var dynamic_1 = require_dynamic();
    var next_1 = require_next();
    var unevaluated_1 = require_unevaluated();
    var format_1 = require_format2();
    var metadata_1 = require_metadata();
    var draft2020Vocabularies = [
      dynamic_1.default,
      core_1.default,
      validation_1.default,
      (0, applicator_1.default)(true),
      format_1.default,
      metadata_1.metadataVocabulary,
      metadata_1.contentVocabulary,
      next_1.default,
      unevaluated_1.default
    ];
    exports.default = draft2020Vocabularies;
  }
});

// node_modules/ajv/dist/vocabularies/discriminator/types.js
var require_types = __commonJS({
  "node_modules/ajv/dist/vocabularies/discriminator/types.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DiscrError = void 0;
    var DiscrError;
    (function(DiscrError2) {
      DiscrError2["Tag"] = "tag";
      DiscrError2["Mapping"] = "mapping";
    })(DiscrError || (exports.DiscrError = DiscrError = {}));
  }
});

// node_modules/ajv/dist/vocabularies/discriminator/index.js
var require_discriminator = __commonJS({
  "node_modules/ajv/dist/vocabularies/discriminator/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var codegen_1 = require_codegen();
    var types_1 = require_types();
    var compile_1 = require_compile();
    var ref_error_1 = require_ref_error();
    var util_1 = require_util();
    var error = {
      message: ({ params: { discrError, tagName } }) => discrError === types_1.DiscrError.Tag ? `tag "${tagName}" must be string` : `value of tag "${tagName}" must be in oneOf`,
      params: ({ params: { discrError, tag, tagName } }) => (0, codegen_1._)`{error: ${discrError}, tag: ${tagName}, tagValue: ${tag}}`
    };
    var def = {
      keyword: "discriminator",
      type: "object",
      schemaType: "object",
      error,
      code(cxt) {
        const { gen, data, schema, parentSchema, it } = cxt;
        const { oneOf } = parentSchema;
        if (!it.opts.discriminator) {
          throw new Error("discriminator: requires discriminator option");
        }
        const tagName = schema.propertyName;
        if (typeof tagName != "string")
          throw new Error("discriminator: requires propertyName");
        if (schema.mapping)
          throw new Error("discriminator: mapping is not supported");
        if (!oneOf)
          throw new Error("discriminator: requires oneOf keyword");
        const valid = gen.let("valid", false);
        const tag = gen.const("tag", (0, codegen_1._)`${data}${(0, codegen_1.getProperty)(tagName)}`);
        gen.if((0, codegen_1._)`typeof ${tag} == "string"`, () => validateMapping(), () => cxt.error(false, { discrError: types_1.DiscrError.Tag, tag, tagName }));
        cxt.ok(valid);
        function validateMapping() {
          const mapping = getMapping();
          gen.if(false);
          for (const tagValue in mapping) {
            gen.elseIf((0, codegen_1._)`${tag} === ${tagValue}`);
            gen.assign(valid, applyTagSchema(mapping[tagValue]));
          }
          gen.else();
          cxt.error(false, { discrError: types_1.DiscrError.Mapping, tag, tagName });
          gen.endIf();
        }
        function applyTagSchema(schemaProp) {
          const _valid = gen.name("valid");
          const schCxt = cxt.subschema({ keyword: "oneOf", schemaProp }, _valid);
          cxt.mergeEvaluated(schCxt, codegen_1.Name);
          return _valid;
        }
        function getMapping() {
          var _a;
          const oneOfMapping = {};
          const topRequired = hasRequired(parentSchema);
          let tagRequired = true;
          for (let i = 0; i < oneOf.length; i++) {
            let sch = oneOf[i];
            if ((sch === null || sch === void 0 ? void 0 : sch.$ref) && !(0, util_1.schemaHasRulesButRef)(sch, it.self.RULES)) {
              const ref = sch.$ref;
              sch = compile_1.resolveRef.call(it.self, it.schemaEnv.root, it.baseId, ref);
              if (sch instanceof compile_1.SchemaEnv)
                sch = sch.schema;
              if (sch === void 0)
                throw new ref_error_1.default(it.opts.uriResolver, it.baseId, ref);
            }
            const propSch = (_a = sch === null || sch === void 0 ? void 0 : sch.properties) === null || _a === void 0 ? void 0 : _a[tagName];
            if (typeof propSch != "object") {
              throw new Error(`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${tagName}"`);
            }
            tagRequired = tagRequired && (topRequired || hasRequired(sch));
            addMappings(propSch, i);
          }
          if (!tagRequired)
            throw new Error(`discriminator: "${tagName}" must be required`);
          return oneOfMapping;
          function hasRequired({ required }) {
            return Array.isArray(required) && required.includes(tagName);
          }
          function addMappings(sch, i) {
            if (sch.const) {
              addMapping(sch.const, i);
            } else if (sch.enum) {
              for (const tagValue of sch.enum) {
                addMapping(tagValue, i);
              }
            } else {
              throw new Error(`discriminator: "properties/${tagName}" must have "const" or "enum"`);
            }
          }
          function addMapping(tagValue, i) {
            if (typeof tagValue != "string" || tagValue in oneOfMapping) {
              throw new Error(`discriminator: "${tagName}" values must be unique strings`);
            }
            oneOfMapping[tagValue] = i;
          }
        }
      }
    };
    exports.default = def;
  }
});

// node_modules/ajv/dist/refs/json-schema-2020-12/schema.json
var require_schema = __commonJS({
  "node_modules/ajv/dist/refs/json-schema-2020-12/schema.json"(exports, module) {
    module.exports = {
      $schema: "https://json-schema.org/draft/2020-12/schema",
      $id: "https://json-schema.org/draft/2020-12/schema",
      $vocabulary: {
        "https://json-schema.org/draft/2020-12/vocab/core": true,
        "https://json-schema.org/draft/2020-12/vocab/applicator": true,
        "https://json-schema.org/draft/2020-12/vocab/unevaluated": true,
        "https://json-schema.org/draft/2020-12/vocab/validation": true,
        "https://json-schema.org/draft/2020-12/vocab/meta-data": true,
        "https://json-schema.org/draft/2020-12/vocab/format-annotation": true,
        "https://json-schema.org/draft/2020-12/vocab/content": true
      },
      $dynamicAnchor: "meta",
      title: "Core and Validation specifications meta-schema",
      allOf: [
        { $ref: "meta/core" },
        { $ref: "meta/applicator" },
        { $ref: "meta/unevaluated" },
        { $ref: "meta/validation" },
        { $ref: "meta/meta-data" },
        { $ref: "meta/format-annotation" },
        { $ref: "meta/content" }
      ],
      type: ["object", "boolean"],
      $comment: "This meta-schema also defines keywords that have appeared in previous drafts in order to prevent incompatible extensions as they remain in common use.",
      properties: {
        definitions: {
          $comment: '"definitions" has been replaced by "$defs".',
          type: "object",
          additionalProperties: { $dynamicRef: "#meta" },
          deprecated: true,
          default: {}
        },
        dependencies: {
          $comment: '"dependencies" has been split and replaced by "dependentSchemas" and "dependentRequired" in order to serve their differing semantics.',
          type: "object",
          additionalProperties: {
            anyOf: [{ $dynamicRef: "#meta" }, { $ref: "meta/validation#/$defs/stringArray" }]
          },
          deprecated: true,
          default: {}
        },
        $recursiveAnchor: {
          $comment: '"$recursiveAnchor" has been replaced by "$dynamicAnchor".',
          $ref: "meta/core#/$defs/anchorString",
          deprecated: true
        },
        $recursiveRef: {
          $comment: '"$recursiveRef" has been replaced by "$dynamicRef".',
          $ref: "meta/core#/$defs/uriReferenceString",
          deprecated: true
        }
      }
    };
  }
});

// node_modules/ajv/dist/refs/json-schema-2020-12/meta/applicator.json
var require_applicator2 = __commonJS({
  "node_modules/ajv/dist/refs/json-schema-2020-12/meta/applicator.json"(exports, module) {
    module.exports = {
      $schema: "https://json-schema.org/draft/2020-12/schema",
      $id: "https://json-schema.org/draft/2020-12/meta/applicator",
      $vocabulary: {
        "https://json-schema.org/draft/2020-12/vocab/applicator": true
      },
      $dynamicAnchor: "meta",
      title: "Applicator vocabulary meta-schema",
      type: ["object", "boolean"],
      properties: {
        prefixItems: { $ref: "#/$defs/schemaArray" },
        items: { $dynamicRef: "#meta" },
        contains: { $dynamicRef: "#meta" },
        additionalProperties: { $dynamicRef: "#meta" },
        properties: {
          type: "object",
          additionalProperties: { $dynamicRef: "#meta" },
          default: {}
        },
        patternProperties: {
          type: "object",
          additionalProperties: { $dynamicRef: "#meta" },
          propertyNames: { format: "regex" },
          default: {}
        },
        dependentSchemas: {
          type: "object",
          additionalProperties: { $dynamicRef: "#meta" },
          default: {}
        },
        propertyNames: { $dynamicRef: "#meta" },
        if: { $dynamicRef: "#meta" },
        then: { $dynamicRef: "#meta" },
        else: { $dynamicRef: "#meta" },
        allOf: { $ref: "#/$defs/schemaArray" },
        anyOf: { $ref: "#/$defs/schemaArray" },
        oneOf: { $ref: "#/$defs/schemaArray" },
        not: { $dynamicRef: "#meta" }
      },
      $defs: {
        schemaArray: {
          type: "array",
          minItems: 1,
          items: { $dynamicRef: "#meta" }
        }
      }
    };
  }
});

// node_modules/ajv/dist/refs/json-schema-2020-12/meta/unevaluated.json
var require_unevaluated2 = __commonJS({
  "node_modules/ajv/dist/refs/json-schema-2020-12/meta/unevaluated.json"(exports, module) {
    module.exports = {
      $schema: "https://json-schema.org/draft/2020-12/schema",
      $id: "https://json-schema.org/draft/2020-12/meta/unevaluated",
      $vocabulary: {
        "https://json-schema.org/draft/2020-12/vocab/unevaluated": true
      },
      $dynamicAnchor: "meta",
      title: "Unevaluated applicator vocabulary meta-schema",
      type: ["object", "boolean"],
      properties: {
        unevaluatedItems: { $dynamicRef: "#meta" },
        unevaluatedProperties: { $dynamicRef: "#meta" }
      }
    };
  }
});

// node_modules/ajv/dist/refs/json-schema-2020-12/meta/content.json
var require_content = __commonJS({
  "node_modules/ajv/dist/refs/json-schema-2020-12/meta/content.json"(exports, module) {
    module.exports = {
      $schema: "https://json-schema.org/draft/2020-12/schema",
      $id: "https://json-schema.org/draft/2020-12/meta/content",
      $vocabulary: {
        "https://json-schema.org/draft/2020-12/vocab/content": true
      },
      $dynamicAnchor: "meta",
      title: "Content vocabulary meta-schema",
      type: ["object", "boolean"],
      properties: {
        contentEncoding: { type: "string" },
        contentMediaType: { type: "string" },
        contentSchema: { $dynamicRef: "#meta" }
      }
    };
  }
});

// node_modules/ajv/dist/refs/json-schema-2020-12/meta/core.json
var require_core3 = __commonJS({
  "node_modules/ajv/dist/refs/json-schema-2020-12/meta/core.json"(exports, module) {
    module.exports = {
      $schema: "https://json-schema.org/draft/2020-12/schema",
      $id: "https://json-schema.org/draft/2020-12/meta/core",
      $vocabulary: {
        "https://json-schema.org/draft/2020-12/vocab/core": true
      },
      $dynamicAnchor: "meta",
      title: "Core vocabulary meta-schema",
      type: ["object", "boolean"],
      properties: {
        $id: {
          $ref: "#/$defs/uriReferenceString",
          $comment: "Non-empty fragments not allowed.",
          pattern: "^[^#]*#?$"
        },
        $schema: { $ref: "#/$defs/uriString" },
        $ref: { $ref: "#/$defs/uriReferenceString" },
        $anchor: { $ref: "#/$defs/anchorString" },
        $dynamicRef: { $ref: "#/$defs/uriReferenceString" },
        $dynamicAnchor: { $ref: "#/$defs/anchorString" },
        $vocabulary: {
          type: "object",
          propertyNames: { $ref: "#/$defs/uriString" },
          additionalProperties: {
            type: "boolean"
          }
        },
        $comment: {
          type: "string"
        },
        $defs: {
          type: "object",
          additionalProperties: { $dynamicRef: "#meta" }
        }
      },
      $defs: {
        anchorString: {
          type: "string",
          pattern: "^[A-Za-z_][-A-Za-z0-9._]*$"
        },
        uriString: {
          type: "string",
          format: "uri"
        },
        uriReferenceString: {
          type: "string",
          format: "uri-reference"
        }
      }
    };
  }
});

// node_modules/ajv/dist/refs/json-schema-2020-12/meta/format-annotation.json
var require_format_annotation = __commonJS({
  "node_modules/ajv/dist/refs/json-schema-2020-12/meta/format-annotation.json"(exports, module) {
    module.exports = {
      $schema: "https://json-schema.org/draft/2020-12/schema",
      $id: "https://json-schema.org/draft/2020-12/meta/format-annotation",
      $vocabulary: {
        "https://json-schema.org/draft/2020-12/vocab/format-annotation": true
      },
      $dynamicAnchor: "meta",
      title: "Format vocabulary meta-schema for annotation results",
      type: ["object", "boolean"],
      properties: {
        format: { type: "string" }
      }
    };
  }
});

// node_modules/ajv/dist/refs/json-schema-2020-12/meta/meta-data.json
var require_meta_data = __commonJS({
  "node_modules/ajv/dist/refs/json-schema-2020-12/meta/meta-data.json"(exports, module) {
    module.exports = {
      $schema: "https://json-schema.org/draft/2020-12/schema",
      $id: "https://json-schema.org/draft/2020-12/meta/meta-data",
      $vocabulary: {
        "https://json-schema.org/draft/2020-12/vocab/meta-data": true
      },
      $dynamicAnchor: "meta",
      title: "Meta-data vocabulary meta-schema",
      type: ["object", "boolean"],
      properties: {
        title: {
          type: "string"
        },
        description: {
          type: "string"
        },
        default: true,
        deprecated: {
          type: "boolean",
          default: false
        },
        readOnly: {
          type: "boolean",
          default: false
        },
        writeOnly: {
          type: "boolean",
          default: false
        },
        examples: {
          type: "array",
          items: true
        }
      }
    };
  }
});

// node_modules/ajv/dist/refs/json-schema-2020-12/meta/validation.json
var require_validation2 = __commonJS({
  "node_modules/ajv/dist/refs/json-schema-2020-12/meta/validation.json"(exports, module) {
    module.exports = {
      $schema: "https://json-schema.org/draft/2020-12/schema",
      $id: "https://json-schema.org/draft/2020-12/meta/validation",
      $vocabulary: {
        "https://json-schema.org/draft/2020-12/vocab/validation": true
      },
      $dynamicAnchor: "meta",
      title: "Validation vocabulary meta-schema",
      type: ["object", "boolean"],
      properties: {
        type: {
          anyOf: [
            { $ref: "#/$defs/simpleTypes" },
            {
              type: "array",
              items: { $ref: "#/$defs/simpleTypes" },
              minItems: 1,
              uniqueItems: true
            }
          ]
        },
        const: true,
        enum: {
          type: "array",
          items: true
        },
        multipleOf: {
          type: "number",
          exclusiveMinimum: 0
        },
        maximum: {
          type: "number"
        },
        exclusiveMaximum: {
          type: "number"
        },
        minimum: {
          type: "number"
        },
        exclusiveMinimum: {
          type: "number"
        },
        maxLength: { $ref: "#/$defs/nonNegativeInteger" },
        minLength: { $ref: "#/$defs/nonNegativeIntegerDefault0" },
        pattern: {
          type: "string",
          format: "regex"
        },
        maxItems: { $ref: "#/$defs/nonNegativeInteger" },
        minItems: { $ref: "#/$defs/nonNegativeIntegerDefault0" },
        uniqueItems: {
          type: "boolean",
          default: false
        },
        maxContains: { $ref: "#/$defs/nonNegativeInteger" },
        minContains: {
          $ref: "#/$defs/nonNegativeInteger",
          default: 1
        },
        maxProperties: { $ref: "#/$defs/nonNegativeInteger" },
        minProperties: { $ref: "#/$defs/nonNegativeIntegerDefault0" },
        required: { $ref: "#/$defs/stringArray" },
        dependentRequired: {
          type: "object",
          additionalProperties: {
            $ref: "#/$defs/stringArray"
          }
        }
      },
      $defs: {
        nonNegativeInteger: {
          type: "integer",
          minimum: 0
        },
        nonNegativeIntegerDefault0: {
          $ref: "#/$defs/nonNegativeInteger",
          default: 0
        },
        simpleTypes: {
          enum: ["array", "boolean", "integer", "null", "number", "object", "string"]
        },
        stringArray: {
          type: "array",
          items: { type: "string" },
          uniqueItems: true,
          default: []
        }
      }
    };
  }
});

// node_modules/ajv/dist/refs/json-schema-2020-12/index.js
var require_json_schema_2020_12 = __commonJS({
  "node_modules/ajv/dist/refs/json-schema-2020-12/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var metaSchema = require_schema();
    var applicator = require_applicator2();
    var unevaluated = require_unevaluated2();
    var content = require_content();
    var core = require_core3();
    var format = require_format_annotation();
    var metadata = require_meta_data();
    var validation = require_validation2();
    var META_SUPPORT_DATA = ["/properties"];
    function addMetaSchema2020($data) {
      ;
      [
        metaSchema,
        applicator,
        unevaluated,
        content,
        core,
        with$data(this, format),
        metadata,
        with$data(this, validation)
      ].forEach((sch) => this.addMetaSchema(sch, void 0, false));
      return this;
      function with$data(ajv, sch) {
        return $data ? ajv.$dataMetaSchema(sch, META_SUPPORT_DATA) : sch;
      }
    }
    exports.default = addMetaSchema2020;
  }
});

// node_modules/ajv/dist/2020.js
var require__ = __commonJS({
  "node_modules/ajv/dist/2020.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MissingRefError = exports.ValidationError = exports.CodeGen = exports.Name = exports.nil = exports.stringify = exports.str = exports._ = exports.KeywordCxt = exports.Ajv2020 = void 0;
    var core_1 = require_core();
    var draft2020_1 = require_draft2020();
    var discriminator_1 = require_discriminator();
    var json_schema_2020_12_1 = require_json_schema_2020_12();
    var META_SCHEMA_ID = "https://json-schema.org/draft/2020-12/schema";
    var Ajv20202 = class extends core_1.default {
      constructor(opts = {}) {
        super({
          ...opts,
          dynamicRef: true,
          next: true,
          unevaluated: true
        });
      }
      _addVocabularies() {
        super._addVocabularies();
        draft2020_1.default.forEach((v) => this.addVocabulary(v));
        if (this.opts.discriminator)
          this.addKeyword(discriminator_1.default);
      }
      _addDefaultMetaSchema() {
        super._addDefaultMetaSchema();
        const { $data, meta } = this.opts;
        if (!meta)
          return;
        json_schema_2020_12_1.default.call(this, $data);
        this.refs["http://json-schema.org/schema"] = META_SCHEMA_ID;
      }
      defaultMeta() {
        return this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(META_SCHEMA_ID) ? META_SCHEMA_ID : void 0);
      }
    };
    exports.Ajv2020 = Ajv20202;
    module.exports = exports = Ajv20202;
    module.exports.Ajv2020 = Ajv20202;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = Ajv20202;
    var validate_1 = require_validate();
    Object.defineProperty(exports, "KeywordCxt", { enumerable: true, get: function() {
      return validate_1.KeywordCxt;
    } });
    var codegen_1 = require_codegen();
    Object.defineProperty(exports, "_", { enumerable: true, get: function() {
      return codegen_1._;
    } });
    Object.defineProperty(exports, "str", { enumerable: true, get: function() {
      return codegen_1.str;
    } });
    Object.defineProperty(exports, "stringify", { enumerable: true, get: function() {
      return codegen_1.stringify;
    } });
    Object.defineProperty(exports, "nil", { enumerable: true, get: function() {
      return codegen_1.nil;
    } });
    Object.defineProperty(exports, "Name", { enumerable: true, get: function() {
      return codegen_1.Name;
    } });
    Object.defineProperty(exports, "CodeGen", { enumerable: true, get: function() {
      return codegen_1.CodeGen;
    } });
    var validation_error_1 = require_validation_error();
    Object.defineProperty(exports, "ValidationError", { enumerable: true, get: function() {
      return validation_error_1.default;
    } });
    var ref_error_1 = require_ref_error();
    Object.defineProperty(exports, "MissingRefError", { enumerable: true, get: function() {
      return ref_error_1.default;
    } });
  }
});

// node_modules/ajv-formats/dist/formats.js
var require_formats = __commonJS({
  "node_modules/ajv-formats/dist/formats.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.formatNames = exports.fastFormats = exports.fullFormats = void 0;
    function fmtDef(validate, compare) {
      return { validate, compare };
    }
    exports.fullFormats = {
      // date: http://tools.ietf.org/html/rfc3339#section-5.6
      date: fmtDef(date, compareDate),
      // date-time: http://tools.ietf.org/html/rfc3339#section-5.6
      time: fmtDef(getTime(true), compareTime),
      "date-time": fmtDef(getDateTime(true), compareDateTime),
      "iso-time": fmtDef(getTime(), compareIsoTime),
      "iso-date-time": fmtDef(getDateTime(), compareIsoDateTime),
      // duration: https://tools.ietf.org/html/rfc3339#appendix-A
      duration: /^P(?!$)((\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+S)?)?|(\d+W)?)$/,
      uri,
      "uri-reference": /^(?:[a-z][a-z0-9+\-.]*:)?(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'"()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\?(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i,
      // uri-template: https://tools.ietf.org/html/rfc6570
      "uri-template": /^(?:(?:[^\x00-\x20"'<>%\\^`{|}]|%[0-9a-f]{2})|\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?::[1-9][0-9]{0,3}|\*)?)*\})*$/i,
      // For the source: https://gist.github.com/dperini/729294
      // For test cases: https://mathiasbynens.be/demo/url-regex
      url: /^(?:https?|ftp):\/\/(?:\S+(?::\S*)?@)?(?:(?!(?:10|127)(?:\.\d{1,3}){3})(?!(?:169\.254|192\.168)(?:\.\d{1,3}){2})(?!172\.(?:1[6-9]|2\d|3[0-1])(?:\.\d{1,3}){2})(?:[1-9]\d?|1\d\d|2[01]\d|22[0-3])(?:\.(?:1?\d{1,2}|2[0-4]\d|25[0-5])){2}(?:\.(?:[1-9]\d?|1\d\d|2[0-4]\d|25[0-4]))|(?:(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)(?:\.(?:[a-z0-9\u{00a1}-\u{ffff}]+-)*[a-z0-9\u{00a1}-\u{ffff}]+)*(?:\.(?:[a-z\u{00a1}-\u{ffff}]{2,})))(?::\d{2,5})?(?:\/[^\s]*)?$/iu,
      email: /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i,
      hostname: /^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i,
      // optimized https://www.safaribooksonline.com/library/view/regular-expressions-cookbook/9780596802837/ch07s16.html
      ipv4: /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/,
      ipv6: /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i,
      regex,
      // uuid: http://tools.ietf.org/html/rfc4122
      uuid: /^(?:urn:uuid:)?[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i,
      // JSON-pointer: https://tools.ietf.org/html/rfc6901
      // uri fragment: https://tools.ietf.org/html/rfc3986#appendix-A
      "json-pointer": /^(?:\/(?:[^~/]|~0|~1)*)*$/,
      "json-pointer-uri-fragment": /^#(?:\/(?:[a-z0-9_\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i,
      // relative JSON-pointer: http://tools.ietf.org/html/draft-luff-relative-json-pointer-00
      "relative-json-pointer": /^(?:0|[1-9][0-9]*)(?:#|(?:\/(?:[^~/]|~0|~1)*)*)$/,
      // the following formats are used by the openapi specification: https://spec.openapis.org/oas/v3.0.0#data-types
      // byte: https://github.com/miguelmota/is-base64
      byte,
      // signed 32 bit integer
      int32: { type: "number", validate: validateInt32 },
      // signed 64 bit integer
      int64: { type: "number", validate: validateInt64 },
      // C-type float
      float: { type: "number", validate: validateNumber },
      // C-type double
      double: { type: "number", validate: validateNumber },
      // hint to the UI to hide input strings
      password: true,
      // unchecked string payload
      binary: true
    };
    exports.fastFormats = {
      ...exports.fullFormats,
      date: fmtDef(/^\d\d\d\d-[0-1]\d-[0-3]\d$/, compareDate),
      time: fmtDef(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, compareTime),
      "date-time": fmtDef(/^\d\d\d\d-[0-1]\d-[0-3]\dt(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)$/i, compareDateTime),
      "iso-time": fmtDef(/^(?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, compareIsoTime),
      "iso-date-time": fmtDef(/^\d\d\d\d-[0-1]\d-[0-3]\d[t\s](?:[0-2]\d:[0-5]\d:[0-5]\d|23:59:60)(?:\.\d+)?(?:z|[+-]\d\d(?::?\d\d)?)?$/i, compareIsoDateTime),
      // uri: https://github.com/mafintosh/is-my-json-valid/blob/master/formats.js
      uri: /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/)?[^\s]*$/i,
      "uri-reference": /^(?:(?:[a-z][a-z0-9+\-.]*:)?\/?\/)?(?:[^\\\s#][^\s#]*)?(?:#[^\\\s]*)?$/i,
      // email (sources from jsen validator):
      // http://stackoverflow.com/questions/201323/using-a-regular-expression-to-validate-an-email-address#answer-8829363
      // http://www.w3.org/TR/html5/forms.html#valid-e-mail-address (search for 'wilful violation')
      email: /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i
    };
    exports.formatNames = Object.keys(exports.fullFormats);
    function isLeapYear(year) {
      return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    }
    var DATE = /^(\d\d\d\d)-(\d\d)-(\d\d)$/;
    var DAYS = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    function date(str) {
      const matches = DATE.exec(str);
      if (!matches)
        return false;
      const year = +matches[1];
      const month = +matches[2];
      const day = +matches[3];
      return month >= 1 && month <= 12 && day >= 1 && day <= (month === 2 && isLeapYear(year) ? 29 : DAYS[month]);
    }
    function compareDate(d1, d2) {
      if (!(d1 && d2))
        return void 0;
      if (d1 > d2)
        return 1;
      if (d1 < d2)
        return -1;
      return 0;
    }
    var TIME = /^(\d\d):(\d\d):(\d\d(?:\.\d+)?)(z|([+-])(\d\d)(?::?(\d\d))?)?$/i;
    function getTime(strictTimeZone) {
      return function time(str) {
        const matches = TIME.exec(str);
        if (!matches)
          return false;
        const hr = +matches[1];
        const min = +matches[2];
        const sec = +matches[3];
        const tz = matches[4];
        const tzSign = matches[5] === "-" ? -1 : 1;
        const tzH = +(matches[6] || 0);
        const tzM = +(matches[7] || 0);
        if (tzH > 23 || tzM > 59 || strictTimeZone && !tz)
          return false;
        if (hr <= 23 && min <= 59 && sec < 60)
          return true;
        const utcMin = min - tzM * tzSign;
        const utcHr = hr - tzH * tzSign - (utcMin < 0 ? 1 : 0);
        return (utcHr === 23 || utcHr === -1) && (utcMin === 59 || utcMin === -1) && sec < 61;
      };
    }
    function compareTime(s1, s2) {
      if (!(s1 && s2))
        return void 0;
      const t1 = (/* @__PURE__ */ new Date("2020-01-01T" + s1)).valueOf();
      const t2 = (/* @__PURE__ */ new Date("2020-01-01T" + s2)).valueOf();
      if (!(t1 && t2))
        return void 0;
      return t1 - t2;
    }
    function compareIsoTime(t1, t2) {
      if (!(t1 && t2))
        return void 0;
      const a1 = TIME.exec(t1);
      const a2 = TIME.exec(t2);
      if (!(a1 && a2))
        return void 0;
      t1 = a1[1] + a1[2] + a1[3];
      t2 = a2[1] + a2[2] + a2[3];
      if (t1 > t2)
        return 1;
      if (t1 < t2)
        return -1;
      return 0;
    }
    var DATE_TIME_SEPARATOR = /t|\s/i;
    function getDateTime(strictTimeZone) {
      const time = getTime(strictTimeZone);
      return function date_time(str) {
        const dateTime = str.split(DATE_TIME_SEPARATOR);
        return dateTime.length === 2 && date(dateTime[0]) && time(dateTime[1]);
      };
    }
    function compareDateTime(dt1, dt2) {
      if (!(dt1 && dt2))
        return void 0;
      const d1 = new Date(dt1).valueOf();
      const d2 = new Date(dt2).valueOf();
      if (!(d1 && d2))
        return void 0;
      return d1 - d2;
    }
    function compareIsoDateTime(dt1, dt2) {
      if (!(dt1 && dt2))
        return void 0;
      const [d1, t1] = dt1.split(DATE_TIME_SEPARATOR);
      const [d2, t2] = dt2.split(DATE_TIME_SEPARATOR);
      const res = compareDate(d1, d2);
      if (res === void 0)
        return void 0;
      return res || compareTime(t1, t2);
    }
    var NOT_URI_FRAGMENT = /\/|:/;
    var URI = /^(?:[a-z][a-z0-9+\-.]*:)(?:\/?\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\.[a-z0-9\-._~!$&'()*+,;=:]+)\]|(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)|(?:[a-z0-9\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\d*)?(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\/(?:(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\/(?:[a-z0-9\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\?(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;
    function uri(str) {
      return NOT_URI_FRAGMENT.test(str) && URI.test(str);
    }
    var BYTE = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/gm;
    function byte(str) {
      BYTE.lastIndex = 0;
      return BYTE.test(str);
    }
    var MIN_INT32 = -(2 ** 31);
    var MAX_INT32 = 2 ** 31 - 1;
    function validateInt32(value) {
      return Number.isInteger(value) && value <= MAX_INT32 && value >= MIN_INT32;
    }
    function validateInt64(value) {
      return Number.isInteger(value);
    }
    function validateNumber() {
      return true;
    }
    var Z_ANCHOR = /[^\\]\\Z/;
    function regex(str) {
      if (Z_ANCHOR.test(str))
        return false;
      try {
        new RegExp(str);
        return true;
      } catch (e) {
        return false;
      }
    }
  }
});

// node_modules/ajv/dist/vocabularies/draft7.js
var require_draft7 = __commonJS({
  "node_modules/ajv/dist/vocabularies/draft7.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var core_1 = require_core2();
    var validation_1 = require_validation();
    var applicator_1 = require_applicator();
    var format_1 = require_format2();
    var metadata_1 = require_metadata();
    var draft7Vocabularies = [
      core_1.default,
      validation_1.default,
      (0, applicator_1.default)(),
      format_1.default,
      metadata_1.metadataVocabulary,
      metadata_1.contentVocabulary
    ];
    exports.default = draft7Vocabularies;
  }
});

// node_modules/ajv/dist/refs/json-schema-draft-07.json
var require_json_schema_draft_07 = __commonJS({
  "node_modules/ajv/dist/refs/json-schema-draft-07.json"(exports, module) {
    module.exports = {
      $schema: "http://json-schema.org/draft-07/schema#",
      $id: "http://json-schema.org/draft-07/schema#",
      title: "Core schema meta-schema",
      definitions: {
        schemaArray: {
          type: "array",
          minItems: 1,
          items: { $ref: "#" }
        },
        nonNegativeInteger: {
          type: "integer",
          minimum: 0
        },
        nonNegativeIntegerDefault0: {
          allOf: [{ $ref: "#/definitions/nonNegativeInteger" }, { default: 0 }]
        },
        simpleTypes: {
          enum: ["array", "boolean", "integer", "null", "number", "object", "string"]
        },
        stringArray: {
          type: "array",
          items: { type: "string" },
          uniqueItems: true,
          default: []
        }
      },
      type: ["object", "boolean"],
      properties: {
        $id: {
          type: "string",
          format: "uri-reference"
        },
        $schema: {
          type: "string",
          format: "uri"
        },
        $ref: {
          type: "string",
          format: "uri-reference"
        },
        $comment: {
          type: "string"
        },
        title: {
          type: "string"
        },
        description: {
          type: "string"
        },
        default: true,
        readOnly: {
          type: "boolean",
          default: false
        },
        examples: {
          type: "array",
          items: true
        },
        multipleOf: {
          type: "number",
          exclusiveMinimum: 0
        },
        maximum: {
          type: "number"
        },
        exclusiveMaximum: {
          type: "number"
        },
        minimum: {
          type: "number"
        },
        exclusiveMinimum: {
          type: "number"
        },
        maxLength: { $ref: "#/definitions/nonNegativeInteger" },
        minLength: { $ref: "#/definitions/nonNegativeIntegerDefault0" },
        pattern: {
          type: "string",
          format: "regex"
        },
        additionalItems: { $ref: "#" },
        items: {
          anyOf: [{ $ref: "#" }, { $ref: "#/definitions/schemaArray" }],
          default: true
        },
        maxItems: { $ref: "#/definitions/nonNegativeInteger" },
        minItems: { $ref: "#/definitions/nonNegativeIntegerDefault0" },
        uniqueItems: {
          type: "boolean",
          default: false
        },
        contains: { $ref: "#" },
        maxProperties: { $ref: "#/definitions/nonNegativeInteger" },
        minProperties: { $ref: "#/definitions/nonNegativeIntegerDefault0" },
        required: { $ref: "#/definitions/stringArray" },
        additionalProperties: { $ref: "#" },
        definitions: {
          type: "object",
          additionalProperties: { $ref: "#" },
          default: {}
        },
        properties: {
          type: "object",
          additionalProperties: { $ref: "#" },
          default: {}
        },
        patternProperties: {
          type: "object",
          additionalProperties: { $ref: "#" },
          propertyNames: { format: "regex" },
          default: {}
        },
        dependencies: {
          type: "object",
          additionalProperties: {
            anyOf: [{ $ref: "#" }, { $ref: "#/definitions/stringArray" }]
          }
        },
        propertyNames: { $ref: "#" },
        const: true,
        enum: {
          type: "array",
          items: true,
          minItems: 1,
          uniqueItems: true
        },
        type: {
          anyOf: [
            { $ref: "#/definitions/simpleTypes" },
            {
              type: "array",
              items: { $ref: "#/definitions/simpleTypes" },
              minItems: 1,
              uniqueItems: true
            }
          ]
        },
        format: { type: "string" },
        contentMediaType: { type: "string" },
        contentEncoding: { type: "string" },
        if: { $ref: "#" },
        then: { $ref: "#" },
        else: { $ref: "#" },
        allOf: { $ref: "#/definitions/schemaArray" },
        anyOf: { $ref: "#/definitions/schemaArray" },
        oneOf: { $ref: "#/definitions/schemaArray" },
        not: { $ref: "#" }
      },
      default: true
    };
  }
});

// node_modules/ajv/dist/ajv.js
var require_ajv = __commonJS({
  "node_modules/ajv/dist/ajv.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MissingRefError = exports.ValidationError = exports.CodeGen = exports.Name = exports.nil = exports.stringify = exports.str = exports._ = exports.KeywordCxt = exports.Ajv = void 0;
    var core_1 = require_core();
    var draft7_1 = require_draft7();
    var discriminator_1 = require_discriminator();
    var draft7MetaSchema = require_json_schema_draft_07();
    var META_SUPPORT_DATA = ["/properties"];
    var META_SCHEMA_ID = "http://json-schema.org/draft-07/schema";
    var Ajv = class extends core_1.default {
      _addVocabularies() {
        super._addVocabularies();
        draft7_1.default.forEach((v) => this.addVocabulary(v));
        if (this.opts.discriminator)
          this.addKeyword(discriminator_1.default);
      }
      _addDefaultMetaSchema() {
        super._addDefaultMetaSchema();
        if (!this.opts.meta)
          return;
        const metaSchema = this.opts.$data ? this.$dataMetaSchema(draft7MetaSchema, META_SUPPORT_DATA) : draft7MetaSchema;
        this.addMetaSchema(metaSchema, META_SCHEMA_ID, false);
        this.refs["http://json-schema.org/schema"] = META_SCHEMA_ID;
      }
      defaultMeta() {
        return this.opts.defaultMeta = super.defaultMeta() || (this.getSchema(META_SCHEMA_ID) ? META_SCHEMA_ID : void 0);
      }
    };
    exports.Ajv = Ajv;
    module.exports = exports = Ajv;
    module.exports.Ajv = Ajv;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = Ajv;
    var validate_1 = require_validate();
    Object.defineProperty(exports, "KeywordCxt", { enumerable: true, get: function() {
      return validate_1.KeywordCxt;
    } });
    var codegen_1 = require_codegen();
    Object.defineProperty(exports, "_", { enumerable: true, get: function() {
      return codegen_1._;
    } });
    Object.defineProperty(exports, "str", { enumerable: true, get: function() {
      return codegen_1.str;
    } });
    Object.defineProperty(exports, "stringify", { enumerable: true, get: function() {
      return codegen_1.stringify;
    } });
    Object.defineProperty(exports, "nil", { enumerable: true, get: function() {
      return codegen_1.nil;
    } });
    Object.defineProperty(exports, "Name", { enumerable: true, get: function() {
      return codegen_1.Name;
    } });
    Object.defineProperty(exports, "CodeGen", { enumerable: true, get: function() {
      return codegen_1.CodeGen;
    } });
    var validation_error_1 = require_validation_error();
    Object.defineProperty(exports, "ValidationError", { enumerable: true, get: function() {
      return validation_error_1.default;
    } });
    var ref_error_1 = require_ref_error();
    Object.defineProperty(exports, "MissingRefError", { enumerable: true, get: function() {
      return ref_error_1.default;
    } });
  }
});

// node_modules/ajv-formats/dist/limit.js
var require_limit = __commonJS({
  "node_modules/ajv-formats/dist/limit.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.formatLimitDefinition = void 0;
    var ajv_1 = require_ajv();
    var codegen_1 = require_codegen();
    var ops = codegen_1.operators;
    var KWDs = {
      formatMaximum: { okStr: "<=", ok: ops.LTE, fail: ops.GT },
      formatMinimum: { okStr: ">=", ok: ops.GTE, fail: ops.LT },
      formatExclusiveMaximum: { okStr: "<", ok: ops.LT, fail: ops.GTE },
      formatExclusiveMinimum: { okStr: ">", ok: ops.GT, fail: ops.LTE }
    };
    var error = {
      message: ({ keyword, schemaCode }) => (0, codegen_1.str)`should be ${KWDs[keyword].okStr} ${schemaCode}`,
      params: ({ keyword, schemaCode }) => (0, codegen_1._)`{comparison: ${KWDs[keyword].okStr}, limit: ${schemaCode}}`
    };
    exports.formatLimitDefinition = {
      keyword: Object.keys(KWDs),
      type: "string",
      schemaType: "string",
      $data: true,
      error,
      code(cxt) {
        const { gen, data, schemaCode, keyword, it } = cxt;
        const { opts, self } = it;
        if (!opts.validateFormats)
          return;
        const fCxt = new ajv_1.KeywordCxt(it, self.RULES.all.format.definition, "format");
        if (fCxt.$data)
          validate$DataFormat();
        else
          validateFormat();
        function validate$DataFormat() {
          const fmts = gen.scopeValue("formats", {
            ref: self.formats,
            code: opts.code.formats
          });
          const fmt = gen.const("fmt", (0, codegen_1._)`${fmts}[${fCxt.schemaCode}]`);
          cxt.fail$data((0, codegen_1.or)((0, codegen_1._)`typeof ${fmt} != "object"`, (0, codegen_1._)`${fmt} instanceof RegExp`, (0, codegen_1._)`typeof ${fmt}.compare != "function"`, compareCode(fmt)));
        }
        function validateFormat() {
          const format = fCxt.schema;
          const fmtDef = self.formats[format];
          if (!fmtDef || fmtDef === true)
            return;
          if (typeof fmtDef != "object" || fmtDef instanceof RegExp || typeof fmtDef.compare != "function") {
            throw new Error(`"${keyword}": format "${format}" does not define "compare" function`);
          }
          const fmt = gen.scopeValue("formats", {
            key: format,
            ref: fmtDef,
            code: opts.code.formats ? (0, codegen_1._)`${opts.code.formats}${(0, codegen_1.getProperty)(format)}` : void 0
          });
          cxt.fail$data(compareCode(fmt));
        }
        function compareCode(fmt) {
          return (0, codegen_1._)`${fmt}.compare(${data}, ${schemaCode}) ${KWDs[keyword].fail} 0`;
        }
      },
      dependencies: ["format"]
    };
    var formatLimitPlugin = (ajv) => {
      ajv.addKeyword(exports.formatLimitDefinition);
      return ajv;
    };
    exports.default = formatLimitPlugin;
  }
});

// node_modules/ajv-formats/dist/index.js
var require_dist = __commonJS({
  "node_modules/ajv-formats/dist/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var formats_1 = require_formats();
    var limit_1 = require_limit();
    var codegen_1 = require_codegen();
    var fullName = new codegen_1.Name("fullFormats");
    var fastName = new codegen_1.Name("fastFormats");
    var formatsPlugin = (ajv, opts = { keywords: true }) => {
      if (Array.isArray(opts)) {
        addFormats2(ajv, opts, formats_1.fullFormats, fullName);
        return ajv;
      }
      const [formats, exportName] = opts.mode === "fast" ? [formats_1.fastFormats, fastName] : [formats_1.fullFormats, fullName];
      const list = opts.formats || formats_1.formatNames;
      addFormats2(ajv, list, formats, exportName);
      if (opts.keywords)
        (0, limit_1.default)(ajv);
      return ajv;
    };
    formatsPlugin.get = (name, mode = "full") => {
      const formats = mode === "fast" ? formats_1.fastFormats : formats_1.fullFormats;
      const f = formats[name];
      if (!f)
        throw new Error(`Unknown format "${name}"`);
      return f;
    };
    function addFormats2(ajv, list, fs, exportName) {
      var _a;
      var _b;
      (_a = (_b = ajv.opts.code).formats) !== null && _a !== void 0 ? _a : _b.formats = (0, codegen_1._)`require("ajv-formats/dist/formats").${exportName}`;
      for (const f of list)
        ajv.addFormat(f, fs[f]);
    }
    module.exports = exports = formatsPlugin;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = formatsPlugin;
  }
});

// node_modules/commander/esm.mjs
var import_index = __toESM(require_commander(), 1);
var {
  program,
  createCommand,
  createArgument,
  createOption,
  CommanderError,
  InvalidArgumentError,
  InvalidOptionArgumentError,
  // deprecated old name
  Command,
  Argument,
  Option,
  Help
} = import_index.default;

// tools/copilot/src/context.ts
import { createHash as createHash5 } from "node:crypto";
import { mkdir as mkdir5, readFile as readFile6, writeFile as writeFile5 } from "node:fs/promises";
import path6 from "node:path";

// tools/paths/src/civ6-paths.ts
import os from "node:os";
import path from "node:path";
import { existsSync } from "node:fs";
function buildCiv6AICopilotPaths(options2 = {}) {
  const platform = normalizePlatform(options2.platform ?? os.platform());
  const pathApi = platform === "win32" ? path.win32 : path.posix;
  const homeDir = options2.homeDir ?? defaultHomeDir(platform);
  const documentsDir = pathApi.join(homeDir, "Documents");
  const civ6UserDataDir = options2.civ6UserDataDir ?? defaultCiv6UserDataDir(platform, homeDir);
  const modsDir = options2.modsDir ?? defaultCiv6ModsDir(platform, civ6UserDataDir);
  const logsDir = options2.logsDir ?? defaultCiv6LogsDir(platform, civ6UserDataDir, homeDir);
  const luaLogPath = options2.luaLogPath ?? pathApi.join(logsDir, "Lua.log");
  const moddingLogPath = pathApi.join(logsDir, "Modding.log");
  const userInterfaceLogPath = pathApi.join(logsDir, "UserInterface.log");
  const databaseLogPath = pathApi.join(logsDir, "Database.log");
  const snapshotDir = options2.snapshotDir ?? pathApi.join(documentsDir, "civ6-ai-copilot-snapshots");
  const handoffDir = options2.handoffDir ?? pathApi.join(documentsDir, "civ6-ai-copilot-handoff");
  const codexHome = options2.codexHome ?? pathApi.join(homeDir, ".codex");
  const skillInstallDir = pathApi.join(codexHome, "skills", "civ6-ai-copilot");
  const analysisArgs = buildAnalysisArgs(options2);
  const evidenceDraftPath = pathApi.join(documentsDir, "civ6-ai-copilot-manual-evidence-draft.json");
  const evidencePath = pathApi.join(documentsDir, "civ6-ai-copilot-manual-evidence.json");
  return {
    platform,
    homeDir,
    civ6UserDataDir,
    modsDir,
    installModDir: pathApi.join(modsDir, "civ6-ai-copilot"),
    logsDir,
    luaLogPath,
    moddingLogPath,
    userInterfaceLogPath,
    databaseLogPath,
    snapshotDir,
    handoffDir,
    codexHome,
    skillInstallDir,
    commands: {
      installModFromBundle: `npm run mod -- install --clean --mods-dir ${quoteArg(modsDir)}`,
      copilot: `npm run copilot -- ${analysisArgs}`,
      context: `npm run context -- --query "<player-question>"`,
      installSkill: `npm run skill:install -- --skills-dir ${quoteArg(pathApi.dirname(skillInstallDir))} --clean`,
      validateInstalledSkill: `npm run skill:validate-installed -- --skills-dir ${quoteArg(pathApi.dirname(skillInstallDir))}`,
      offlineSmoke: `npm run smoke:offline -- --output-dir ${quoteArg(pathApi.join(documentsDir, "civ6-ai-copilot-offline-smoke"))} --clean`,
      bridgeOnce: `npm run bridge -- --input-log ${quoteArg(luaLogPath)} --output-dir ${quoteArg(snapshotDir)}`,
      bridgeWatch: `npm run bridge -- --input-log ${quoteArg(luaLogPath)} --output-dir ${quoteArg(snapshotDir)} --watch`,
      doctor: `npm run doctor -- --input-log ${quoteArg(luaLogPath)} --modding-log ${quoteArg(moddingLogPath)} --user-interface-log ${quoteArg(userInterfaceLogPath)} --database-log ${quoteArg(databaseLogPath)} --snapshot-dir ${quoteArg(snapshotDir)} --format markdown`,
      preflight: `npm run preflight -- --snapshot-dir ${quoteArg(snapshotDir)} ${analysisArgs}`,
      handoff: `npm run handoff -- --snapshot-dir ${quoteArg(snapshotDir)} --output-dir ${quoteArg(handoffDir)} ${analysisArgs} --clean`,
      evidenceDraft: `npm run evidence:draft -- --input-log ${quoteArg(luaLogPath)} --snapshot-dir ${quoteArg(snapshotDir)} --handoff-dir ${quoteArg(handoffDir)} --output ${quoteArg(evidenceDraftPath)} --format markdown`,
      evidenceFinalize: `npm run evidence:finalize -- --input ${quoteArg(evidenceDraftPath)} --output ${quoteArg(evidencePath)} --confirm-windows-smoke --confirm-multiplayer-fairness --confirm-mac-codex-copilot --confirm-artifact-scope --civ6-build ${quoteArg("<civ6-build-id>")} --format markdown`,
      evidenceValidate: `npm run evidence:validate -- --evidence ${quoteArg(evidencePath)} --format markdown`
    }
  };
}
function normalizePlatform(platform) {
  if (platform === "win32" || platform === "darwin") {
    return platform;
  }
  return "linux";
}
function buildAnalysisArgs(options2) {
  const intents = normalizedList(options2.intents);
  const modules = normalizedList(options2.requiredModules);
  const stableIntents = intents.length > 0 ? intents : ["turn-priority"];
  return [
    ...stableIntents.flatMap((intent) => ["--intent", quoteArg(intent)]),
    ...modules.flatMap((moduleName) => ["--module", quoteArg(moduleName)])
  ].join(" ");
}
function normalizedList(values) {
  return [...new Set((values ?? []).map((value) => value.trim()).filter(Boolean))];
}
function defaultCiv6UserDataDir(platform, homeDir) {
  if (platform === "win32") {
    return path.win32.join(homeDir, "Documents", "My Games", "Sid Meier's Civilization VI");
  }
  if (platform === "darwin") {
    return path.posix.join(homeDir, "Library", "Application Support", "Sid Meier's Civilization VI");
  }
  return path.posix.join(homeDir, ".local", "share", "Aspyr", "Sid Meier's Civilization VI");
}
function defaultCiv6ModsDir(platform, civ6UserDataDir) {
  if (platform === "win32") {
    return path.win32.join(civ6UserDataDir, "Mods");
  }
  if (platform === "darwin") {
    return path.posix.join(civ6UserDataDir, "Sid Meier's Civilization VI", "Mods");
  }
  return path.posix.join(civ6UserDataDir, "Mods");
}
function defaultCiv6LogsDir(platform, civ6UserDataDir, homeDir) {
  if (platform === "win32") {
    const localAppDataLogsDir = path.win32.join(
      homeDir,
      "AppData",
      "Local",
      "Firaxis Games",
      "Sid Meier's Civilization VI",
      "Logs"
    );
    if (existsSync(localAppDataLogsDir)) {
      return localAppDataLogsDir;
    }
    return path.win32.join(civ6UserDataDir, "Logs");
  }
  if (platform === "darwin") {
    return path.posix.join(civ6UserDataDir, "Firaxis Games", "Sid Meier's Civilization VI", "Logs");
  }
  return path.posix.join(civ6UserDataDir, "Logs");
}
function defaultHomeDir(platform) {
  if (platform === normalizePlatform(os.platform())) {
    return os.homedir();
  }
  const username = currentUsername();
  if (platform === "win32") {
    return path.win32.join("C:\\Users", username);
  }
  if (platform === "darwin") {
    return path.posix.join("/Users", username);
  }
  return path.posix.join("/home", username);
}
function currentUsername() {
  try {
    const username = os.userInfo().username.trim();
    if (username) {
      return username;
    }
  } catch {
  }
  return path.basename(os.homedir()) || "Player";
}
function quoteArg(value) {
  return `"${value.replace(/"/g, '\\"')}"`;
}

// tools/render-map/src/render-map.ts
import { readFile, writeFile } from "node:fs/promises";

// tools/snapshot/src/validate.ts
var import__ = __toESM(require__(), 1);
var import_ajv_formats = __toESM(require_dist(), 1);

// schemas/snapshot.schema.json
var snapshot_schema_default = {
  $schema: "https://json-schema.org/draft/2020-12/schema",
  $id: "https://civ6-ai-copilot.local/schemas/snapshot.schema.json",
  title: "civ6-ai-copilot player-visible snapshot",
  type: "object",
  required: [
    "schemaVersion",
    "exportedAt",
    "source",
    "session",
    "localPlayer",
    "modules",
    "cities",
    "units",
    "visibleMap",
    "techs",
    "civics",
    "government",
    "resources",
    "diplomacy",
    "attention",
    "confidence",
    "moduleStatus",
    "selection",
    "governors",
    "trade",
    "cityStates"
  ],
  additionalProperties: false,
  properties: {
    schemaVersion: { type: "string", const: "0.3.0" },
    exportedAt: { type: "string", format: "date-time" },
    source: {
      type: "object",
      required: ["modId", "modVersion", "compatVersion", "transport", "visibilityMode", "protocolVersion", "exportId"],
      additionalProperties: false,
      properties: {
        modId: { type: "string", const: "civ6-ai-copilot" },
        modVersion: { type: "string" },
        compatVersion: { type: "string", pattern: "^\\d+\\.\\d+$" },
        transport: { type: "string", enum: ["lua-log"] },
        visibilityMode: { type: "string", const: "player-visible" },
        exportId: { type: "string" },
        exportType: { type: "string", enum: ["turn", "full", "modules", "map-window", "visible-map", "diagnostic"] },
        protocolVersion: { type: "string", const: "0.3.0" }
      }
    },
    session: {
      type: "object",
      required: ["sessionId", "gameTurn", "ruleset", "gameSpeed", "mapSize", "isMultiplayer", "idScope"],
      additionalProperties: false,
      properties: {
        sessionId: { type: "string", minLength: 1 },
        gameTurn: { type: "integer", minimum: 0 },
        ruleset: { type: "string" },
        gameSpeed: { type: "string" },
        mapSize: { type: "string" },
        humanPlayerCount: { type: "integer", minimum: 0 },
        isMultiplayer: { type: "boolean" },
        idScope: { type: "string", enum: ["load"] }
      }
    },
    localPlayer: { $ref: "#/$defs/playerSummary" },
    modules: {
      type: "array",
      items: { type: "string", enum: ["meta", "localPlayer", "selection", "cities", "units", "governors", "trade", "cityStates", "techs", "civics", "government", "policies", "resources", "diplomacyPublic", "visibleMap", "economy"] },
      uniqueItems: true
    },
    selection: { $ref: "#/$defs/selection" },
    cities: {
      type: "array",
      items: { $ref: "#/$defs/city" }
    },
    units: {
      type: "array",
      items: { $ref: "#/$defs/unit" }
    },
    governors: { $ref: "#/$defs/governors" },
    trade: { $ref: "#/$defs/trade" },
    cityStates: { $ref: "#/$defs/cityStates" },
    visibleMap: {
      type: "object",
      required: ["source", "visibility", "confidence", "tiles"],
      additionalProperties: false,
      properties: {
        source: { $ref: "#/$defs/sourceKind" },
        visibility: { $ref: "#/$defs/visibilityKind" },
        confidence: { $ref: "#/$defs/confidenceKind" },
        scope: { type: "string", enum: ["player-visible-revealed"] },
        truncated: { type: "boolean" },
        tileLimit: { type: "integer", minimum: 1 },
        revealedTileCount: { type: "integer", minimum: 0 },
        worldIndex: {
          type: "object",
          additionalProperties: false,
          properties: {
            truncated: { type: "boolean" },
            cities: {
              type: "array",
              items: {
                type: "object",
                required: ["x", "y"],
                additionalProperties: false,
                properties: {
                  x: { type: "integer" },
                  y: { type: "integer" },
                  ownerPlayerId: { type: "integer" },
                  name: { type: "string" }
                }
              }
            },
            resources: {
              type: "array",
              items: {
                type: "object",
                required: ["x", "y", "resourceType"],
                additionalProperties: false,
                properties: {
                  x: { type: "integer" },
                  y: { type: "integer" },
                  resourceType: { type: "string" }
                }
              }
            }
          }
        },
        bounds: {
          type: "object",
          additionalProperties: false,
          properties: {
            minX: { type: "integer" },
            maxX: { type: "integer" },
            minY: { type: "integer" },
            maxY: { type: "integer" }
          }
        },
        tiles: {
          type: "array",
          items: { $ref: "#/$defs/tile" }
        }
      }
    },
    techs: { $ref: "#/$defs/progression" },
    civics: { $ref: "#/$defs/progression" },
    government: {
      type: "object",
      required: ["source", "visibility", "confidence", "currentGovernment", "policySlots", "policies"],
      additionalProperties: false,
      properties: {
        source: { $ref: "#/$defs/sourceKind" },
        visibility: { $ref: "#/$defs/visibilityKind" },
        confidence: { $ref: "#/$defs/confidenceKind" },
        currentGovernment: { $ref: "#/$defs/namedType" },
        policySlots: {
          type: "object",
          additionalProperties: { type: "integer", minimum: 0 }
        },
        policies: {
          type: "array",
          items: { $ref: "#/$defs/namedType" }
        },
        canChangePolicies: { type: "boolean" },
        availablePolicies: {
          type: "array",
          items: {
            type: "object",
            required: ["type"],
            additionalProperties: false,
            properties: {
              type: { type: "string" },
              name: { type: "string" },
              slotType: { type: "string" },
              description: { type: "string" }
            }
          }
        }
      }
    },
    resources: {
      type: "object",
      required: ["source", "visibility", "confidence", "items"],
      additionalProperties: false,
      properties: {
        source: { $ref: "#/$defs/sourceKind" },
        visibility: { $ref: "#/$defs/visibilityKind" },
        confidence: { $ref: "#/$defs/confidenceKind" },
        items: {
          type: "array",
          items: {
            type: "object",
            required: ["type", "amount"],
            additionalProperties: false,
            properties: {
              type: { type: "string" },
              name: { type: "string" },
              amount: { type: "number" }
            }
          }
        }
      }
    },
    diplomacy: {
      type: "object",
      required: ["source", "visibility", "confidence", "metPlayers"],
      additionalProperties: false,
      properties: {
        source: { $ref: "#/$defs/sourceKind" },
        visibility: { $ref: "#/$defs/visibilityKind" },
        confidence: { $ref: "#/$defs/confidenceKind" },
        metPlayers: {
          type: "array",
          items: {
            type: "object",
            required: ["playerId", "civilizationType", "relationship"],
            additionalProperties: false,
            properties: {
              playerId: { type: "integer" },
              civilizationType: { type: "string" },
              leaderType: { type: "string" },
              relationship: { type: "string" },
              militaryScore: { type: "number" },
              visibility: { $ref: "#/$defs/visibilityKind" },
              source: { $ref: "#/$defs/sourceKind" },
              confidence: { $ref: "#/$defs/confidenceKind" }
            }
          }
        }
      }
    },
    attention: {
      type: "array",
      items: {
        type: "object",
        required: ["kind", "message", "severity", "source", "visibility", "confidence"],
        additionalProperties: false,
        properties: {
          kind: { type: "string" },
          message: { type: "string" },
          severity: { type: "string", enum: ["info", "warning", "urgent"] },
          source: { $ref: "#/$defs/sourceKind" },
          visibility: { $ref: "#/$defs/visibilityKind" },
          confidence: { $ref: "#/$defs/confidenceKind" }
        }
      }
    },
    confidence: {
      type: "object",
      required: ["overall"],
      additionalProperties: { $ref: "#/$defs/confidenceKind" },
      properties: {
        overall: { $ref: "#/$defs/confidenceKind" }
      }
    },
    extensions: { type: "object", additionalProperties: true },
    moduleStatus: {
      type: "object",
      propertyNames: { enum: ["meta", "localPlayer", "selection", "cities", "units", "governors", "trade", "cityStates", "techs", "civics", "government", "policies", "resources", "diplomacyPublic", "visibleMap", "economy"] },
      additionalProperties: {
        type: "object",
        additionalProperties: false,
        required: ["capturedTurn", "capturedAt", "exportId"],
        properties: {
          capturedTurn: { type: "integer", minimum: 0 },
          capturedAt: { type: "string", format: "date-time" },
          exportId: { type: "string", minLength: 1 },
          scope: { type: "string", enum: ["own-only", "own-and-visible"] }
        }
      }
    },
    economy: {
      type: "object",
      additionalProperties: false,
      required: ["source", "visibility", "confidence"],
      properties: {
        source: { $ref: "#/$defs/sourceKind" },
        visibility: { const: "own", type: "string" },
        confidence: { $ref: "#/$defs/confidenceKind" },
        sciencePerTurn: { type: "number" },
        culturePerTurn: { type: "number" },
        faithPerTurn: { type: "number" },
        goldPerTurn: { type: "number" },
        goldBalance: { type: "number" },
        faithBalance: { type: "number" },
        goldIncomePerTurn: { type: "number" },
        goldMaintenancePerTurn: { type: "number" }
      }
    }
  },
  $defs: {
    mapFieldStatus: {
      type: "object",
      additionalProperties: false,
      properties: {
        ownerPlayerId: {
          enum: [
            "known",
            "empty",
            "unknown"
          ]
        },
        featureType: {
          enum: [
            "known",
            "empty",
            "unknown"
          ]
        },
        resourceType: {
          enum: [
            "known",
            "empty",
            "unknown"
          ]
        },
        improvementType: {
          enum: [
            "known",
            "empty",
            "unknown"
          ]
        },
        routeType: {
          enum: [
            "known",
            "empty",
            "unknown"
          ]
        },
        districtType: {
          enum: [
            "known",
            "empty",
            "unknown"
          ]
        }
      }
    },
    mapKnowledge: {
      type: "object",
      additionalProperties: false,
      required: [
        "sessionId",
        "localPlayerId",
        "width",
        "height",
        "tiles"
      ],
      properties: {
        sessionId: {
          type: "string"
        },
        localPlayerId: {
          type: "integer",
          minimum: 0
        },
        width: {
          type: "integer",
          minimum: 0
        },
        height: {
          type: "integer",
          minimum: 0
        },
        wrapX: {
          type: "boolean"
        },
        wrapY: {
          type: "boolean"
        },
        tiles: {
          type: "array",
          items: {
            type: "object",
            additionalProperties: false,
            required: [
              "x",
              "y",
              "fieldStatus"
            ],
            properties: {
              x: {
                type: "integer"
              },
              y: {
                type: "integer"
              },
              fieldStatus: {
                $ref: "#/$defs/mapFieldStatus"
              },
              lastObserved: {
                type: "object",
                required: [
                  "observedTurn",
                  "observedAt",
                  "facts",
                  "fieldStatus"
                ],
                additionalProperties: false,
                properties: {
                  observedTurn: {
                    type: "integer",
                    minimum: 0
                  },
                  observedAt: {
                    type: "string",
                    format: "date-time"
                  },
                  facts: {
                    $ref: "#/$defs/tile"
                  },
                  fieldStatus: {
                    $ref: "#/$defs/mapFieldStatus"
                  }
                }
              }
            }
          }
        }
      }
    },
    sourceKind: { type: "string", enum: ["lua-api", "ui-derived", "gameinfo-static", "inferred", "fixture"] },
    visibilityKind: { type: "string", enum: ["own", "visible-now", "revealed", "public-known", "player-visible"] },
    confidenceKind: { type: "string", enum: ["confirmed", "inferred", "low"] },
    namedType: {
      type: "object",
      required: ["type"],
      additionalProperties: false,
      properties: {
        type: { type: "string" },
        name: { type: "string" }
      }
    },
    districtFact: {
      type: "object",
      required: ["type"],
      additionalProperties: false,
      properties: {
        type: { type: "string" },
        name: { type: "string" },
        isBuilt: { type: "boolean" }
      }
    },
    playerSummary: {
      type: "object",
      required: ["source", "visibility", "confidence", "localPlayerId", "civilizationType", "leaderType"],
      additionalProperties: false,
      properties: {
        source: { $ref: "#/$defs/sourceKind" },
        visibility: { $ref: "#/$defs/visibilityKind" },
        confidence: { $ref: "#/$defs/confidenceKind" },
        localPlayerId: { type: "integer", minimum: 0 },
        civilizationType: { type: "string" },
        leaderType: { type: "string" },
        isHuman: { type: "boolean" }
      }
    },
    city: {
      type: "object",
      required: ["source", "visibility", "confidence", "id", "name", "ownerPlayerId", "x", "y", "population"],
      additionalProperties: false,
      properties: {
        source: { $ref: "#/$defs/sourceKind" },
        visibility: { $ref: "#/$defs/visibilityKind" },
        confidence: { $ref: "#/$defs/confidenceKind" },
        id: { type: "string" },
        name: { type: "string" },
        ownerPlayerId: { type: "integer" },
        x: { type: "integer" },
        y: { type: "integer" },
        population: { type: "integer", minimum: 1 },
        currentProduction: { $ref: "#/$defs/namedType" },
        turnsUntilComplete: { type: "integer", minimum: 0 },
        yields: {
          type: "object",
          additionalProperties: { type: "number" }
        },
        housing: { type: "number" },
        amenities: { type: "number" },
        amenitiesNeeded: { type: "number" },
        turnsUntilGrowth: { type: "integer", minimum: 0 },
        turnsUntilStarvation: { type: "integer", minimum: 0 },
        buildings: { type: "array", items: { $ref: "#/$defs/namedType" } },
        districts: { type: "array", items: { $ref: "#/$defs/districtFact" } },
        populationLimitedDistrictsUsed: { type: "integer", minimum: 0 },
        populationLimitedDistrictsCapacity: { type: "integer", minimum: 0 },
        currentProductionProgress: { type: "number", minimum: 0 },
        currentProductionCost: { type: "number", minimum: 0 },
        foodStock: { type: "number", minimum: 0 },
        foodSurplus: { type: "number" },
        growthThreshold: { type: "number", minimum: 0 },
        underSiege: { type: "boolean" }
      }
    },
    unit: {
      type: "object",
      required: ["source", "visibility", "confidence", "id", "type", "ownerPlayerId", "x", "y"],
      additionalProperties: false,
      properties: {
        source: { $ref: "#/$defs/sourceKind" },
        visibility: { $ref: "#/$defs/visibilityKind" },
        confidence: { $ref: "#/$defs/confidenceKind" },
        id: { type: "string" },
        type: { type: "string" },
        name: { type: "string" },
        ownerPlayerId: { type: "integer" },
        originalOwnerPlayerId: { type: "integer", minimum: 0 },
        isLevied: { type: "boolean" },
        levyTurnsRemaining: { type: "integer", minimum: 0 },
        x: { type: "integer" },
        y: { type: "integer" },
        damage: { type: "integer", minimum: 0 },
        movesRemaining: { type: "number", minimum: 0 },
        formationClass: { type: "string" },
        combatStrength: { type: "number", minimum: 0 },
        rangedStrength: { type: "number", minimum: 0 },
        bombardStrength: { type: "number", minimum: 0 },
        range: { type: "number", minimum: 0 },
        maxMoves: { type: "number", minimum: 0 },
        buildCharges: { type: "integer", minimum: 0 },
        experience: { type: "number", minimum: 0 },
        experienceForNextLevel: { type: "number", minimum: 0 },
        level: { type: "integer", minimum: 0 },
        promotions: { type: "array", items: { $ref: "#/$defs/namedType" } },
        militaryFormation: { type: "string", enum: ["standard", "corps", "army"] },
        upgradeCost: { type: "number", minimum: 0 }
      }
    },
    tile: {
      type: "object",
      required: ["source", "visibility", "confidence", "x", "y", "revealed", "visibleNow"],
      additionalProperties: false,
      properties: {
        source: { $ref: "#/$defs/sourceKind" },
        visibility: { $ref: "#/$defs/visibilityKind" },
        confidence: { $ref: "#/$defs/confidenceKind" },
        x: { type: "integer" },
        y: { type: "integer" },
        revealed: { type: "boolean" },
        visibleNow: { type: "boolean" },
        terrainType: { type: "string" },
        featureType: { type: "string" },
        resourceType: { type: "string" },
        resourceAmount: { type: "integer", minimum: 0 },
        improvementType: { type: "string" },
        routeType: { type: "string" },
        districtType: { type: "string" },
        continentType: { type: "string" },
        isWater: { type: "boolean" },
        isLake: { type: "boolean" },
        isCoastalLand: { type: "boolean" },
        isFreshWater: { type: "boolean" },
        isRiver: { type: "boolean" },
        isHills: { type: "boolean" },
        isMountain: { type: "boolean" },
        isImpassable: { type: "boolean" },
        isNaturalWonder: { type: "boolean" },
        riverEdges: {
          type: "array",
          items: { type: "string", enum: ["W", "NW", "NE"] },
          uniqueItems: true
        },
        cliffEdges: {
          type: "array",
          items: { type: "string", enum: ["W", "NW", "NE"] },
          uniqueItems: true
        },
        appeal: { type: "number" },
        yields: {
          type: "object",
          additionalProperties: { type: "number" }
        },
        ownerPlayerId: { type: "integer" },
        cityId: { type: "string" },
        unitIds: {
          type: "array",
          items: { type: "string" }
        }
      }
    },
    progression: {
      type: "object",
      required: ["source", "visibility", "confidence", "current", "completed", "available"],
      additionalProperties: false,
      properties: {
        source: { $ref: "#/$defs/sourceKind" },
        visibility: { $ref: "#/$defs/visibilityKind" },
        confidence: { $ref: "#/$defs/confidenceKind" },
        current: { $ref: "#/$defs/namedType" },
        completed: {
          type: "array",
          items: { $ref: "#/$defs/namedType" }
        },
        available: {
          type: "array",
          items: { $ref: "#/$defs/namedType" }
        },
        boosts: {
          type: "array",
          items: {
            type: "object",
            required: ["type", "boosted"],
            additionalProperties: false,
            properties: {
              type: { type: "string" },
              boosted: { type: "boolean" },
              confidence: { $ref: "#/$defs/confidenceKind" }
            }
          }
        },
        currentProgress: { type: "number", minimum: 0 },
        currentCost: { type: "number", minimum: 0 }
      }
    },
    availability: { type: "string", enum: ["available", "not-applicable", "unavailable"] },
    selection: {
      type: "object",
      required: ["source", "visibility", "confidence", "city", "unit"],
      additionalProperties: false,
      properties: {
        source: { $ref: "#/$defs/sourceKind" },
        visibility: { const: "own", type: "string" },
        confidence: { $ref: "#/$defs/confidenceKind" },
        city: { $ref: "#/$defs/selectionEntity" },
        unit: { $ref: "#/$defs/selectionEntity" }
      }
    },
    selectionEntity: {
      type: "object",
      required: ["status", "id"],
      additionalProperties: false,
      oneOf: [
        {
          properties: {
            status: { const: "selected" },
            id: { type: "string", minLength: 1 }
          }
        },
        {
          properties: {
            status: { enum: ["none", "unsupported", "error"] },
            id: { type: "null" }
          }
        }
      ],
      properties: {
        status: { type: "string", enum: ["selected", "none", "unsupported", "error"] },
        id: { type: ["string", "null"] }
      }
    },
    governors: {
      type: "object",
      required: ["source", "visibility", "confidence", "availability"],
      additionalProperties: false,
      properties: {
        source: { $ref: "#/$defs/sourceKind" },
        visibility: { const: "player-visible", type: "string" },
        confidence: { $ref: "#/$defs/confidenceKind" },
        availability: { $ref: "#/$defs/availability" },
        titlesAvailable: { type: "integer", minimum: 0 },
        titlesSpent: { type: "integer", minimum: 0 },
        canAppoint: { type: "boolean" },
        governors: {
          type: "array",
          items: {
            type: "object",
            required: ["type"],
            additionalProperties: false,
            properties: {
              type: { type: "string" },
              name: { type: "string" },
              title: { type: "string" },
              appointed: { type: "boolean" },
              assigned: { type: "boolean" },
              assignedCityId: { type: "string" },
              assignedCityName: { type: "string" },
              established: { type: "boolean" },
              turnsToEstablish: { type: "integer", minimum: 0 },
              turnsUntilEstablished: { type: "integer", minimum: 0 },
              neutralizedTurns: { type: "integer", minimum: 0 },
              status: { type: "string", enum: ["needs-assignment", "transitioning", "established", "neutralized"] },
              promotions: { type: "array", items: { $ref: "#/$defs/namedType" } }
            }
          }
        }
      }
    },
    trade: {
      type: "object",
      required: ["source", "visibility", "confidence", "availability"],
      additionalProperties: false,
      properties: {
        source: { $ref: "#/$defs/sourceKind" },
        visibility: { const: "player-visible", type: "string" },
        confidence: { $ref: "#/$defs/confidenceKind" },
        availability: { $ref: "#/$defs/availability" },
        capacity: { type: "integer", minimum: 0 },
        activeCount: { type: "integer", minimum: 0 },
        routes: {
          type: "array",
          items: {
            type: "object",
            additionalProperties: false,
            properties: {
              originCityId: { type: "string" },
              originCityName: { type: "string" },
              destinationCityId: { type: "string" },
              destinationCityName: { type: "string" },
              turnsRemaining: { type: "integer", minimum: 0 }
            }
          }
        }
      }
    },
    cityStates: {
      type: "object",
      required: ["source", "visibility", "confidence", "availability"],
      additionalProperties: false,
      properties: {
        source: { $ref: "#/$defs/sourceKind" },
        visibility: { const: "player-visible", type: "string" },
        confidence: { $ref: "#/$defs/confidenceKind" },
        availability: { $ref: "#/$defs/availability" },
        availableEnvoys: { type: "integer", minimum: 0 },
        cityStates: {
          type: "array",
          items: {
            type: "object",
            required: ["playerId", "type"],
            additionalProperties: false,
            properties: {
              playerId: { type: "integer", minimum: 0 },
              type: { type: "string" },
              name: { type: "string" },
              envoys: { type: "integer", minimum: 0 },
              isSuzerain: { type: "boolean" },
              suzerainPlayerId: { type: "integer", minimum: 0 },
              rewards: {
                type: "object",
                additionalProperties: false,
                properties: {
                  oneEnvoy: { type: "string" },
                  threeEnvoys: { type: "string" },
                  sixEnvoys: { type: "string" },
                  suzerain: { type: "string" }
                }
              },
              quests: {
                type: "array",
                items: {
                  type: "object",
                  required: ["type"],
                  additionalProperties: false,
                  properties: {
                    type: { type: "string" },
                    name: { type: "string" },
                    description: { type: "string" },
                    turnsRemaining: { type: "integer", minimum: 0 },
                    reward: { type: "string" }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};

// tools/snapshot/src/fairness.ts
var forbiddenKeyPatterns = [
  /hidden/i,
  /allPlayersPrivateState/i,
  /unmetPlayers/i,
  /secretDiplomacy/i,
  /privateDiplomacy/i,
  /otherPlayerPolicies/i,
  /otherPlayerTechs/i,
  /otherPlayerCivics/i,
  /invisibleUnits/i,
  /allKnowledge/i
];
function runFairnessChecks(snapshot) {
  const issues = [];
  const root = asRecord(snapshot);
  if (!root) {
    return [{ path: "$", message: "snapshot must be an object" }];
  }
  walkForbiddenKeys(root, "$", issues);
  if (asRecord(root.source)?.visibilityMode !== "player-visible") {
    issues.push({ path: "$.source.visibilityMode", message: "visibilityMode must be player-visible" });
  }
  const localPlayerId = asRecord(root.localPlayer)?.localPlayerId;
  const units = Array.isArray(root.units) ? root.units : [];
  for (const [index, value] of units.entries()) {
    const unit = asRecord(value);
    if (!unit) {
      continue;
    }
    const isOwnUnit = unit.ownerPlayerId === localPlayerId;
    if (!isOwnUnit && unit.visibility !== "visible-now") {
      issues.push({
        path: `$.units[${index}].visibility`,
        message: "non-local units must be currently visible"
      });
    }
    if (!isOwnUnit) {
      for (const key of [
        "movesRemaining",
        "maxMoves",
        "range",
        "buildCharges",
        "experience",
        "experienceForNextLevel",
        "level",
        "promotions",
        "militaryFormation",
        "upgradeCost",
        "canAct",
        "canPromote"
      ]) {
        if (key in unit) issues.push({ path: `$.units[${index}].${key}`, message: "foreign unit private action/experience state must not be exported" });
      }
    }
  }
  const cities = Array.isArray(root.cities) ? root.cities : [];
  for (const [index, value] of cities.entries()) {
    const city = asRecord(value);
    if (city && city.ownerPlayerId !== localPlayerId) {
      issues.push({ path: `$.cities[${index}]`, message: "city operations are local-player-only" });
    }
    const production = asRecord(city?.currentProduction);
    if (!production) {
      continue;
    }
    if (typeof production.type === "string" && /^-?\d+$/.test(production.type)) {
      issues.push({
        path: `$.cities[${index}].currentProduction.type`,
        message: "currentProduction.type must be a UNIT_*, BUILDING_*, DISTRICT_*, PROJECT_*, or UNKNOWN_PRODUCTION identifier, not a raw production hash"
      });
    }
    if (typeof production.name === "string" && /^-?\d+$/.test(production.name)) {
      issues.push({
        path: `$.cities[${index}].currentProduction.name`,
        message: "currentProduction.name must be localized text or UNKNOWN_PRODUCTION, not a raw production hash"
      });
    }
  }
  const visibleMap = asRecord(root.visibleMap);
  const tiles = Array.isArray(visibleMap?.tiles) ? visibleMap.tiles : [];
  const mapKnowledge = asRecord(asRecord(root.extensions)?.mapKnowledge);
  if (mapKnowledge) {
    const session = asRecord(root.session);
    if (mapKnowledge.sessionId !== session?.sessionId || mapKnowledge.localPlayerId !== localPlayerId) {
      issues.push({ path: "$.extensions.mapKnowledge", message: "map observations must belong to this player and load session" });
    }
    const current = new Map(tiles.map((t) => {
      const r = asRecord(t);
      return [`${r?.x},${r?.y}`, r];
    }));
    const seen = /* @__PURE__ */ new Set();
    const records2 = Array.isArray(mapKnowledge.tiles) ? mapKnowledge.tiles : [];
    for (const [index, item] of records2.entries()) {
      const row = asRecord(item);
      const key = `${row?.x},${row?.y}`;
      const tile = current.get(key);
      const at = `$.extensions.mapKnowledge.tiles[${index}]`;
      if (!tile || tile.revealed !== true || seen.has(key)) {
        issues.push({ path: at, message: "observation records must uniquely match exported revealed tiles" });
      }
      seen.add(key);
      const status = asRecord(row?.fieldStatus);
      if (tile?.visibleNow !== true && status && Object.keys(status).length > 0) {
        issues.push({ path: `${at}.fieldStatus`, message: "fog must not expose current field availability" });
      }
      for (const [field, state] of Object.entries(status ?? {})) {
        if (state === "empty" && tile?.[field] !== void 0) {
          issues.push({ path: `${at}.fieldStatus.${field}`, message: "empty field must not also carry a value" });
        }
      }
      const observation = asRecord(row?.lastObserved);
      if (!observation) continue;
      const facts = asRecord(observation.facts);
      if (tile?.visibleNow === true || facts?.x !== row?.x || facts?.y !== row?.y || facts?.visibleNow !== true || facts?.revealed !== true || facts?.visibility !== "visible-now") {
        issues.push({ path: `${at}.lastObserved`, message: "historical facts must describe an earlier visible observation of this fog tile" });
      }
      if (typeof observation.observedTurn !== "number" || observation.observedTurn > Number(session?.gameTurn)) {
        issues.push({ path: `${at}.lastObserved.observedTurn`, message: "observation cannot come from a future turn" });
      }
      if (typeof observation.observedAt === "string" && typeof root.exportedAt === "string" && Date.parse(observation.observedAt) > Date.parse(root.exportedAt)) {
        issues.push({ path: `${at}.lastObserved.observedAt`, message: "observation cannot be newer than the export" });
      }
      for (const [field, state] of Object.entries(asRecord(observation.fieldStatus) ?? {})) {
        if (state === "empty" && facts?.[field] !== void 0 || state === "known" && facts?.[field] === void 0) {
          issues.push({ path: `${at}.lastObserved.fieldStatus.${field}`, message: "historical field availability must match observed facts" });
        }
      }
      if (facts && "unitIds" in facts) issues.push({ path: `${at}.lastObserved.facts`, message: "unit state must not be carried into fog" });
      if (facts?.resourceAmount !== void 0 && typeof facts?.resourceType !== "string") {
        issues.push({ path: `${at}.lastObserved.facts.resourceAmount`, message: "historical resource amount requires an identified type" });
      }
    }
  }
  for (const [index, value] of tiles.entries()) {
    const tile = asRecord(value);
    if (!tile) {
      continue;
    }
    if (tile.revealed !== true) {
      issues.push({
        path: `$.visibleMap.tiles[${index}].revealed`,
        message: "snapshot must not include unrevealed tiles"
      });
    }
    if (Array.isArray(tile.unitIds) && tile.visibleNow !== true) {
      issues.push({
        path: `$.visibleMap.tiles[${index}].unitIds`,
        message: "tiles with units must be currently visible"
      });
    }
    if (tile.visibleNow !== true) {
      const allowed = /* @__PURE__ */ new Set(["source", "visibility", "confidence", "x", "y", "revealed", "visibleNow"]);
      for (const key of Object.keys(tile)) {
        if (!allowed.has(key)) issues.push({ path: `$.visibleMap.tiles[${index}].${key}`, message: "fog tiles must not expose current Plot state" });
      }
    }
    if (tile.resourceAmount !== void 0 && typeof tile.resourceType !== "string") {
      issues.push({ path: `$.visibleMap.tiles[${index}].resourceAmount`, message: "resource amount requires an identified visible resource type" });
    }
    if (tile.visibility !== (tile.visibleNow === true ? "visible-now" : "revealed")) {
      issues.push({ path: `$.visibleMap.tiles[${index}].visibility`, message: "tile visibility must match visibleNow" });
    }
    if (typeof tile.terrainType === "string" && /^-?\d+$/.test(tile.terrainType)) {
      issues.push({
        path: `$.visibleMap.tiles[${index}].terrainType`,
        message: "terrainType must be a TERRAIN_* identifier, not a raw plot terrain index"
      });
    }
    if (typeof tile.featureType === "string" && /^-?\d+$/.test(tile.featureType)) {
      issues.push({
        path: `$.visibleMap.tiles[${index}].featureType`,
        message: "featureType must be a FEATURE_* identifier, not a raw plot feature index"
      });
    }
    if (typeof tile.resourceType === "string" && /^-?\d+$/.test(tile.resourceType)) {
      issues.push({
        path: `$.visibleMap.tiles[${index}].resourceType`,
        message: "resourceType must be a visible RESOURCE_* identifier, not a raw plot resource index"
      });
    }
  }
  for (const key of ["localPlayer", "techs", "civics", "government", "resources", "economy"]) {
    const value = asRecord(root[key]);
    if (value && value.visibility !== "own") issues.push({ path: `$.${key}.visibility`, message: "private modules must be own-player data" });
  }
  const metPlayers = asRecord(root.diplomacy);
  const diplomacyRows = Array.isArray(metPlayers?.metPlayers) ? metPlayers.metPlayers : [];
  for (const [index, value] of diplomacyRows.entries()) {
    const row = asRecord(value);
    if (!row) {
      continue;
    }
    if (row.visibility !== "public-known") {
      issues.push({
        path: `$.diplomacy.metPlayers[${index}].visibility`,
        message: "other-player diplomacy rows must be public-known"
      });
    }
  }
  return issues;
}
function walkForbiddenKeys(value, currentPath, issues) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => walkForbiddenKeys(item, `${currentPath}[${index}]`, issues));
    return;
  }
  const record = asRecord(value);
  if (!record) {
    return;
  }
  for (const [key, child] of Object.entries(record)) {
    const childPath = `${currentPath}.${key}`;
    if (forbiddenKeyPatterns.some((pattern) => pattern.test(key))) {
      issues.push({
        path: childPath,
        message: `forbidden multiplayer/private field key: ${key}`
      });
    }
    walkForbiddenKeys(child, childPath, issues);
  }
}
function asRecord(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : void 0;
}

// tools/snapshot/src/module-cache.ts
var MODULE_FIELDS = {
  meta: void 0,
  localPlayer: "localPlayer",
  selection: "selection",
  cities: "cities",
  units: "units",
  governors: "governors",
  trade: "trade",
  cityStates: "cityStates",
  visibleMap: "visibleMap",
  techs: "techs",
  civics: "civics",
  government: "government",
  policies: "government",
  resources: "resources",
  diplomacyPublic: "diplomacy",
  economy: "economy"
};
function moduleContractErrors(snapshot) {
  const errors = [];
  const modules = Array.isArray(snapshot.modules) ? snapshot.modules : [];
  const status = snapshot.moduleStatus;
  if (!status || typeof status !== "object") return ["$.moduleStatus is required"];
  for (const moduleName of modules) {
    const capture = status[moduleName];
    if (!capture || capture.capturedTurn !== snapshot.session?.gameTurn) {
      errors.push(`$.moduleStatus.${moduleName} must capture the current snapshot turn`);
    }
    const field = MODULE_FIELDS[moduleName];
    if (field && snapshot[field] === void 0) errors.push(`$.${field} is required for module ${moduleName}`);
  }
  for (const [moduleName, capture] of Object.entries(status)) {
    if (capture && capture.capturedTurn > (snapshot.session?.gameTurn ?? -1)) {
      errors.push(`$.moduleStatus.${moduleName} cannot be from a future turn`);
    }
  }
  if (modules.includes("government") !== modules.includes("policies")) {
    errors.push("government and policies share one payload and must be refreshed together");
  }
  if (modules.includes("government") && ["capturedTurn", "capturedAt", "exportId"].some((key) => status.government?.[key] !== status.policies?.[key])) {
    errors.push("government and policies must have the same capture provenance");
  }
  return errors;
}

// tools/snapshot/src/validate.ts
var cachedValidator;
var addFormats = import_ajv_formats.default;
async function validateSnapshotObject(snapshot) {
  const validate = await getValidator();
  const shapeOk = validate(snapshot);
  const schemaErrors = shapeOk ? [] : (validate.errors ?? []).map((error) => `${error.instancePath || "$"} ${error.message ?? "is invalid"}`);
  if (shapeOk) schemaErrors.push(...moduleContractErrors(snapshot));
  const schemaOk = schemaErrors.length === 0;
  const fairnessIssues = runFairnessChecks(snapshot);
  const fairnessOk = fairnessIssues.length === 0;
  return {
    ok: schemaOk && fairnessOk,
    schemaOk,
    fairnessOk,
    schemaErrors,
    fairnessIssues
  };
}
async function getValidator() {
  if (cachedValidator) {
    return cachedValidator;
  }
  const ajv = new import__.Ajv2020({ allErrors: true, strict: true });
  addFormats(ajv);
  const compiled = ajv.compile(snapshot_schema_default);
  cachedValidator = compiled;
  return compiled;
}

// tools/render-map/src/render-map.ts
var RenderMapError = class extends Error {
  constructor(message, validation) {
    super(message);
    this.validation = validation;
    this.name = "RenderMapError";
  }
  validation;
};
async function renderSnapshotMapFile(snapshotPath, options2 = {}) {
  const snapshot = JSON.parse(await readFile(snapshotPath, "utf8"));
  return renderSnapshotMapObject(snapshot, options2);
}
async function renderSnapshotMapToFile(snapshotPath, outputPath, options2 = {}) {
  const rendered = await renderSnapshotMapFile(snapshotPath, options2);
  await writeFile(outputPath, rendered.svg, "utf8");
  return rendered;
}
async function renderSnapshotMapObject(snapshot, options2 = {}) {
  const validation = await validateSnapshotObject(snapshot);
  if (!validation.ok && !options2.allowInvalid) {
    throw new RenderMapError("snapshot failed schema or multiplayer fairness validation", validation);
  }
  const usable = (name) => snapshot.modules?.includes(name) && snapshot.moduleStatus?.[name]?.capturedTurn === snapshot.session?.gameTurn;
  const exportedTiles = usable("visibleMap") && Array.isArray(snapshot.visibleMap?.tiles) ? snapshot.visibleMap.tiles : [];
  const diskKeys = options2.disk ? new Set(options2.disk.map((coord) => coordKey(coord.x, coord.y))) : void 0;
  const tiles = diskKeys ? exportedTiles.filter((tile) => diskKeys.has(coordKey(tile.x, tile.y))) : exportedTiles;
  const cities = (usable("cities") && Array.isArray(snapshot.cities) ? snapshot.cities : []).filter((city) => !diskKeys || diskKeys.has(coordKey(city.x, city.y)));
  const units = (usable("units") && Array.isArray(snapshot.units) ? snapshot.units : []).filter((unit) => !diskKeys || diskKeys.has(coordKey(unit.x, unit.y)));
  const bounds = options2.bounds ?? getBounds(usable("visibleMap") ? snapshot.visibleMap?.bounds : void 0, tiles);
  const tileSize = options2.tileSize ?? defaultTileSize(options2.level);
  const layout = createHexLayout(bounds, tileSize);
  const padding = 24;
  const headerHeight = 54;
  const legendHeight = 78;
  const width = Math.max(options2.level === "world" ? 360 : 520, Math.ceil(layout.mapWidth + padding * 2));
  const height = Math.max(options2.level ? 180 : 260, Math.ceil(headerHeight + layout.mapHeight + padding + legendHeight));
  const cityById = new Map(cities.map((city) => [city.id, city]));
  const unitsById = new Map(units.map((unit) => [unit.id, unit]));
  const unitsByCoord = groupUnitsByCoord(units);
  const exportedTileKeys = new Set(tiles.map((tile) => coordKey(tile.x, tile.y)));
  const missingCoords = (options2.disk ?? []).filter((coord) => !exportedTileKeys.has(coordKey(coord.x, coord.y)));
  const tileElements = tiles.map((tile) => renderTile(tile, bounds, layout, padding, headerHeight, options2.level)).join("\n");
  const coordinateOnlyTiles = renderCoordinateOnlyTiles({
    values: [...cities, ...units, ...missingCoords, ...options2.rings ?? []],
    exportedTileKeys,
    bounds,
    layout,
    padding,
    headerHeight
  });
  const ringElements = renderRings(options2.rings ?? [], bounds, layout, padding, headerHeight);
  const cityElements = cities.filter((city) => isWithinBounds(city, bounds)).map((city) => renderCity(city, bounds, layout, padding, headerHeight, options2.level)).join("\n");
  const unitElements = renderUnits({ tiles, unitsByCoord, unitsById, bounds, layout, padding, headerHeight });
  const tileLabels = options2.level === "world" ? "" : tiles.map((tile) => renderTileLabel(tile, cityById, bounds, layout, padding, headerHeight, options2.level)).join("\n");
  const viewName = options2.level === "world" ? "\u4E16\u754C" : options2.level === "region" ? "\u533A\u57DF" : options2.level === "local" ? "\u5C40\u90E8" : "\u5730\u56FE";
  const title = `${viewName} \xB7 \u7B2C ${snapshot.session?.gameTurn ?? "?"} \u56DE\u5408`;
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeXml(title)}">
  <title>${escapeXml(title)}</title>
  <desc>Player-visible hex map.</desc>
  <rect x="0" y="0" width="${width}" height="${height}" fill="#f8f7f2"/>
  <text x="${padding}" y="22" font-family="Arial, sans-serif" font-size="14" font-weight="700" fill="#1f2933">${escapeXml(title)}</text>
  <text x="${padding}" y="42" font-family="Arial, sans-serif" font-size="11" fill="#52606d">\u5730\u5757 ${tiles.length} \xB7 \u57CE\u5E02 ${cities.length} \xB7 \u5355\u4F4D ${units.length}</text>
  <g id="tiles">
${indent(tileElements, 4)}
${indent(coordinateOnlyTiles, 4)}
${indent(ringElements, 4)}
${indent(tileLabels, 4)}
${indent(cityElements, 4)}
${indent(unitElements, 4)}
  </g>
${indent(renderLegend(padding, height - legendHeight + 20), 2)}
</svg>
`;
  return {
    svg,
    validation,
    counts: {
      tiles: tiles.length,
      cities: cities.length,
      units: units.length
    }
  };
}
function defaultTileSize(level) {
  if (level === "world") return 18;
  if (level === "region") return 28;
  if (level === "local") return 42;
  return 34;
}
function renderTile(tile, bounds, layout, padding, headerHeight, level) {
  const { cx, cy } = hexCenter(tile, bounds, layout, padding, headerHeight);
  const fill = terrainFill(tile.terrainType, tile.isMountain === true);
  const stroke = tile.visibleNow ? "#243b53" : "#9fb3c8";
  const opacity = tile.visibleNow ? "1" : "0.62";
  const className = tile.visibleNow ? "tile visible-now" : "tile revealed-only";
  const ownerRing = typeof tile.ownerPlayerId === "number" ? `<polygon points="${hexPoints(cx, cy, layout.radius * 0.78)}" fill="none" stroke="${ownerStroke(tile.ownerPlayerId)}" stroke-width="2" opacity="0.9"/>` : "";
  const resourceMark = level === "world" && resourceClass(tile.resourceType) ? `<circle cx="${cx}" cy="${cy}" r="${Math.max(2.5, layout.radius * 0.22)}" fill="${resourceClass(tile.resourceType) === "strategic" ? "#f2c14e" : "#9b51e0"}"/>` : "";
  return `<g class="${className}" data-tile="${tile.x},${tile.y}"><polygon points="${hexPoints(cx, cy, layout.radius)}" fill="${fill}" stroke="${stroke}" stroke-width="1.2" opacity="${opacity}">${tileTitle(tile)}</polygon>${ownerRing}${resourceMark}</g>`;
}
function renderTileLabel(tile, cityById, bounds, layout, padding, headerHeight, level) {
  const { cx, cy } = hexCenter(tile, bounds, layout, padding, headerHeight);
  const city = tile.cityId ? cityById.get(tile.cityId) : void 0;
  const resource = readableName(tile.resourceType);
  const label = level === "local" ? resource : city?.name ?? resource;
  const yieldLine = level === "local" ? formatYields(tile.yields) : "";
  const resourceAttr = tile.resourceType ? ` data-resource-type="${escapeXml(tile.resourceType)}"` : "";
  const labelText = label ? `<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" font-weight="700" fill="#102a43">${escapeXml(label)}</text>` : "";
  const yieldText = yieldLine ? `<text x="${cx}" y="${cy + 9}" text-anchor="middle" font-family="Arial, sans-serif" font-size="7" fill="#102a43">${escapeXml(yieldLine)}</text>` : "";
  return `<g class="tile-label" data-coord="${tile.x},${tile.y}"${resourceAttr}><title>${escapeXml(tileTitleText(tile, city))}</title>${labelText}${yieldText}<text x="${cx}" y="${cy + layout.radius * 0.56}" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" fill="#102a43">${escapeXml(`${tile.x},${tile.y}`)}</text></g>`;
}
function renderRings(rings, bounds, layout, padding, headerHeight) {
  return rings.filter((ring) => isWithinBounds(ring, bounds)).map((ring) => {
    const { cx, cy } = hexCenter(ring, bounds, layout, padding, headerHeight);
    const color = ring.kind === "settle" ? "#2f9e44" : ring.kind === "workable" ? "#f2c14e" : "#e8590c";
    return `<polygon points="${hexPoints(cx, cy, layout.radius * 0.92)}" fill="none" stroke="${color}" stroke-width="1.4" stroke-dasharray="2 2" opacity="0.85"><title>${ring.kind} ${ring.x},${ring.y}</title></polygon>`;
  }).join("\n");
}
function renderCoordinateOnlyTiles(options2) {
  const seen = /* @__PURE__ */ new Set();
  const elements = [];
  for (const value of options2.values) {
    if (!isWithinBounds(value, options2.bounds)) {
      continue;
    }
    const key = coordKey(value.x, value.y);
    if (options2.exportedTileKeys.has(key) || seen.has(key)) {
      continue;
    }
    seen.add(key);
    const { cx, cy } = hexCenter(value, options2.bounds, options2.layout, options2.padding, options2.headerHeight);
    elements.push(
      `<g class="tile not-exported-coordinate" data-tile="${key}"><polygon points="${hexPoints(cx, cy, options2.layout.radius)}" fill="none" stroke="#6b7280" stroke-width="1.1" stroke-dasharray="3 3" opacity="0.78"><title>${escapeXml(`${key} \xB7 not in visibleMap.tiles`)}</title></polygon></g>`
    );
  }
  return elements.join("\n");
}
function renderCity(city, bounds, layout, padding, headerHeight, level) {
  const { cx, cy } = hexCenter(city, bounds, layout, padding, headerHeight);
  const caption = level === "region" && typeof city.population === "number" ? `${city.name ?? city.id ?? "City"} ${city.population}` : city.name ?? city.id ?? "City";
  return `<g data-city="${escapeXml(city.id ?? "")}"><circle cx="${cx}" cy="${cy}" r="${Math.max(6, layout.radius * 0.4)}" fill="#f7c948" stroke="#8d2b0b" stroke-width="2"/><text x="${cx}" y="${cy + 3}" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" font-weight="700" fill="#1f2933">C</text><text x="${cx}" y="${cy - layout.radius - 5}" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="700" fill="#1f2933">${escapeXml(caption)}</text></g>`;
}
function renderUnits(options2) {
  const renderedUnitIds = /* @__PURE__ */ new Set();
  const elements = [];
  for (const tile of options2.tiles) {
    const tileUnits = [
      ...coordUnits(tile, options2.unitsByCoord),
      ...Array.isArray(tile.unitIds) ? tile.unitIds.map((unitId) => options2.unitsById.get(unitId)).filter(Boolean) : []
    ];
    for (const unit of tileUnits) {
      if (renderedUnitIds.has(unit.id)) {
        continue;
      }
      renderedUnitIds.add(unit.id);
      elements.push(renderUnit(unit, options2.bounds, options2.layout, options2.padding, options2.headerHeight));
    }
  }
  for (const unit of [...options2.unitsById.values()]) {
    if (renderedUnitIds.has(unit.id) || !isWithinBounds(unit, options2.bounds)) {
      continue;
    }
    renderedUnitIds.add(unit.id);
    elements.push(renderUnit(unit, options2.bounds, options2.layout, options2.padding, options2.headerHeight));
  }
  return elements.join("\n");
}
function renderUnit(unit, bounds, layout, padding, headerHeight) {
  const center = hexCenter(unit, bounds, layout, padding, headerHeight);
  const cx = center.cx + layout.radius * 0.42;
  const cy = center.cy - layout.radius * 0.36;
  const own = unit.visibility === "own";
  const fill = own ? "#2f80ed" : "#d64545";
  const label = unit.name ?? unit.type ?? "Unit";
  const marker = shortUnit(unit.type);
  const unitTypeAttr = unit.type ? ` data-unit-type="${escapeXml(unit.type)}"` : "";
  return `<g data-unit="${escapeXml(unit.id ?? "")}"${unitTypeAttr}><circle cx="${cx}" cy="${cy}" r="${Math.max(5.8, layout.radius * 0.38)}" fill="${fill}" stroke="#102a43" stroke-width="1.5"/><text x="${cx}" y="${cy + 2.6}" text-anchor="middle" font-family="Arial, sans-serif" font-size="7" font-weight="700" fill="#ffffff">${escapeXml(marker)}</text><title>${escapeXml(label)} @ ${unit.x},${unit.y}</title></g>`;
}
function renderLegend(x, y) {
  return `<g id="legend">
  <text x="${x}" y="${y}" font-family="Arial, sans-serif" font-size="12" font-weight="700" fill="#1f2933">\u56FE\u4F8B</text>
  <polygon points="${hexPoints(x + 9, y + 22, 8)}" fill="#a7d489" stroke="#243b53"/><text x="${x + 24}" y="${y + 26}" font-family="Arial, sans-serif" font-size="11" fill="#334e68">\u89C6\u91CE</text>
  <polygon points="${hexPoints(x + 142, y + 22, 8)}" fill="#d7d2c8" stroke="#9fb3c8" opacity="0.62"/><text x="${x + 157}" y="${y + 26}" font-family="Arial, sans-serif" font-size="11" fill="#334e68">\u8FF7\u96FE</text>
  <circle cx="${x + 248}" cy="${y + 22}" r="7" fill="#f7c948" stroke="#8d2b0b"/><text x="${x + 262}" y="${y + 26}" font-family="Arial, sans-serif" font-size="11" fill="#334e68">\u57CE\u5E02</text>
  <circle cx="${x + 9}" cy="${y + 48}" r="7" fill="#2f80ed" stroke="#102a43"/><text x="${x + 24}" y="${y + 52}" font-family="Arial, sans-serif" font-size="11" fill="#334e68">\u5DF1\u65B9\u5355\u4F4D</text>
  <circle cx="${x + 142}" cy="${y + 48}" r="7" fill="#d64545" stroke="#102a43"/><text x="${x + 157}" y="${y + 52}" font-family="Arial, sans-serif" font-size="11" fill="#334e68">\u5916\u65B9\u5355\u4F4D</text>
  <polygon points="${hexPoints(x + 248, y + 48, 8)}" fill="none" stroke="#6b7280" stroke-dasharray="3 3"/><text x="${x + 263}" y="${y + 52}" font-family="Arial, sans-serif" font-size="11" fill="#334e68">\u7F3A\u6D4B</text>
</g>`;
}
function getBounds(bounds, tiles) {
  if (bounds && Number.isFinite(bounds.minX) && Number.isFinite(bounds.maxX) && Number.isFinite(bounds.minY) && Number.isFinite(bounds.maxY)) {
    return bounds;
  }
  if (tiles.length === 0) {
    return { minX: 0, maxX: 0, minY: 0, maxY: 0 };
  }
  return {
    minX: Math.min(...tiles.map((tile) => tile.x ?? 0)),
    maxX: Math.max(...tiles.map((tile) => tile.x ?? 0)),
    minY: Math.min(...tiles.map((tile) => tile.y ?? 0)),
    maxY: Math.max(...tiles.map((tile) => tile.y ?? 0))
  };
}
function createHexLayout(bounds, tileSize) {
  const radius = tileSize / 2;
  const hexWidth = Math.sqrt(3) * radius;
  const hexHeight = radius * 2;
  const rowStep = radius * 1.5;
  const columns = bounds.maxX - bounds.minX + 1;
  const rows = bounds.maxY - bounds.minY + 1;
  return {
    radius,
    hexWidth,
    hexHeight,
    rowStep,
    mapWidth: columns * hexWidth + hexWidth / 2,
    mapHeight: rows <= 1 ? hexHeight : hexHeight + (rows - 1) * rowStep
  };
}
function hexCenter(value, bounds, layout, padding, headerHeight) {
  const x = value.x ?? bounds.minX;
  const y = value.y ?? bounds.minY;
  const column = x - bounds.minX;
  const row = bounds.maxY - y;
  const rowOffset = Math.abs(y) % 2 === 1 ? layout.hexWidth / 2 : 0;
  return {
    cx: padding + layout.hexWidth / 2 + column * layout.hexWidth + rowOffset,
    cy: headerHeight + layout.radius + row * layout.rowStep
  };
}
function isWithinBounds(value, bounds) {
  const x = value.x ?? Number.NaN;
  const y = value.y ?? Number.NaN;
  return x >= bounds.minX && x <= bounds.maxX && y >= bounds.minY && y <= bounds.maxY;
}
function groupUnitsByCoord(units) {
  const grouped = /* @__PURE__ */ new Map();
  for (const unit of units) {
    const key = coordKey(unit.x, unit.y);
    const current = grouped.get(key) ?? [];
    current.push(unit);
    grouped.set(key, current);
  }
  return grouped;
}
function coordUnits(tile, grouped) {
  return grouped.get(coordKey(tile.x, tile.y)) ?? [];
}
function coordKey(x, y) {
  return `${x ?? "?"},${y ?? "?"}`;
}
function terrainFill(terrainType, mountain = false) {
  if (mountain) return "#b7b7a4";
  const value = terrainType ?? "";
  if (value.includes("COAST") || value.includes("OCEAN")) {
    return "#8ecae6";
  }
  if (value.includes("DESERT")) {
    return "#e9d8a6";
  }
  if (value.includes("TUNDRA") || value.includes("SNOW")) {
    return "#d9e2ec";
  }
  if (value.includes("HILL") || value.includes("MOUNTAIN")) {
    return "#b7b7a4";
  }
  if (value.includes("PLAINS")) {
    return "#c9d787";
  }
  if (value.includes("GRASS")) {
    return "#a7d489";
  }
  return "#d7d2c8";
}
function ownerStroke(ownerPlayerId) {
  const palette = ["#2f80ed", "#d64545", "#9b51e0", "#27ae60", "#f2994a", "#2d9cdb"];
  return palette[Math.abs(ownerPlayerId) % palette.length];
}
function hexPoints(cx, cy, radius) {
  const points = [];
  for (let i = 0; i < 6; i += 1) {
    const angle = Math.PI / 180 * (60 * i - 30);
    points.push(`${round(cx + radius * Math.cos(angle))},${round(cy + radius * Math.sin(angle))}`);
  }
  return points.join(" ");
}
function tileTitle(tile) {
  return `<title>${escapeXml(tileTitleText(tile))}</title>`;
}
function tileTitleText(tile, city) {
  const visibility = tile.visibleNow ? "currently visible" : "revealed only";
  const parts = [
    `${tile.x},${tile.y}`,
    visibility,
    city?.name,
    tile.terrainType,
    tile.featureType,
    tile.resourceType,
    tile.isFreshWater === true ? "fresh water" : void 0,
    tile.isRiver === true ? `river${tile.riverEdges && tile.riverEdges.length > 0 ? ` ${tile.riverEdges.join("/")}` : ""}` : void 0,
    tile.isCoastalLand === true ? "coastal land" : void 0,
    tile.isHills === true ? "hills" : void 0,
    tile.isMountain === true ? "mountain" : void 0,
    tile.isImpassable === true ? "impassable" : void 0,
    tile.cliffEdges && tile.cliffEdges.length > 0 ? `cliff ${tile.cliffEdges.join("/")}` : void 0,
    tile.improvementType,
    tile.routeType,
    tile.districtType,
    typeof tile.appeal === "number" ? `appeal ${tile.appeal}` : void 0,
    tile.yields ? `yields ${Object.entries(tile.yields).map(([key, value]) => `${key}=${value}`).join("/")}` : void 0
  ].filter((value) => typeof value === "string" && value.length > 0);
  return parts.join(" \xB7 ");
}
function round(value) {
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}
function shortUnit(unitType) {
  const normalized = unitType?.replace(/^UNIT_/, "") ?? "";
  const knownCodes = {
    ARCHER: "AR",
    BUILDER: "BD",
    GALLEY: "GA",
    SCOUT: "SC",
    SETTLER: "ST",
    SLINGER: "SL",
    WARRIOR: "WR"
  };
  if (knownCodes[normalized]) {
    return knownCodes[normalized];
  }
  return normalized.slice(0, 2) || "U";
}
function escapeXml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function indent(value, spaces) {
  if (!value.trim()) {
    return "";
  }
  const prefix = " ".repeat(spaces);
  return value.split("\n").map((line) => `${prefix}${line}`).join("\n");
}
function resourceClass(resourceType) {
  if (!resourceType || resourceType === "UNKNOWN_RESOURCE" || resourceType === "-1") return void 0;
  const name = resourceType.replace(/^RESOURCE_/, "");
  if (["HORSES", "IRON", "NITER", "COAL", "OIL", "ALUMINUM", "URANIUM"].includes(name)) return "strategic";
  if (["BANANAS", "CATTLE", "COPPER", "CRABS", "DEER", "FISH", "RICE", "SHEEP", "STONE", "WHEAT", "MAIZE"].includes(name)) return "bonus";
  return "luxury";
}
function readableName(value) {
  if (!value || value.startsWith("UNKNOWN")) return void 0;
  return value.replace(/^(RESOURCE_|TERRAIN_|FEATURE_|IMPROVEMENT_|ROUTE_|DISTRICT_|UNIT_|CIVILIZATION_|LEADER_)/, "").replace(/_/g, " ").toLowerCase();
}
function formatYields(yields) {
  if (!yields) return "";
  const labels = {
    YIELD_FOOD: "\u7CAE",
    YIELD_PRODUCTION: "\u9524",
    YIELD_GOLD: "\u91D1",
    YIELD_SCIENCE: "\u79D1",
    YIELD_CULTURE: "\u6587",
    YIELD_FAITH: "\u4FE1"
  };
  return Object.entries(yields).filter(([, amount]) => amount !== 0).map(([key, amount]) => `${labels[key] ?? key}:${amount}`).join(" ");
}

// tools/project/src/version.ts
import { existsSync as existsSync2, readFileSync } from "node:fs";
import path2 from "node:path";
import { fileURLToPath } from "node:url";
var moduleDir = path2.dirname(fileURLToPath(import.meta.url));
var versionPath = [
  path2.resolve(moduleDir, "../project-version.json"),
  path2.resolve(moduleDir, "../../../project-version.json"),
  path2.resolve("project-version.json")
].find((candidate) => existsSync2(candidate));
if (!versionPath) {
  throw new Error("\u627E\u4E0D\u5230 project-version.json\u3002\u6280\u80FD\u76EE\u5F55\u9700\u8981\u81EA\u5E26\u8BE5\u6587\u4EF6\uFF0C\u4E0D\u80FD\u4F9D\u8D56\u5F53\u524D\u5DE5\u4F5C\u76EE\u5F55\u3002");
}
var projectVersion = JSON.parse(readFileSync(versionPath, "utf8"));
var PROJECT_NAME = projectVersion.projectName;
var DISPLAY_NAME = projectVersion.displayName;
var CHINESE_DISPLAY_NAME = projectVersion.chineseDisplayName;
var VERSION = projectVersion.version;
var COMPAT_VERSION = projectVersion.compatVersion;
var SCHEMA_VERSION = projectVersion.schemaVersion;
var PROTOCOL_VERSION = projectVersion.protocolVersion;
var WORKSHOP_VERSION = projectVersion.workshopVersion;
var MOD_ID = projectVersion.modId;
var MOD_GUID = projectVersion.modGuid;
var MOD_FOLDER_NAME_FROM_VERSION = projectVersion.modFolderName;
var SKILL_NAME = projectVersion.skillName;
var LUA_STATE_NAME = projectVersion.luaStateName;
var LOG_MARKER_PREFIX = projectVersion.logMarkerPrefix;
function compatFromVersion(version) {
  const match = version.match(/^(\d+)\.(\d+)\.\d+(?:[-+].*)?$/);
  return match ? `${match[1]}.${match[2]}` : void 0;
}

// tools/copilot/src/adjacent-units.ts
function adjacentOwnUnits(snapshot) {
  const localPlayerId = snapshot.localPlayer?.localPlayerId;
  const units = Array.isArray(snapshot.units) ? snapshot.units : [];
  const tiles = Array.isArray(snapshot.visibleMap?.tiles) ? snapshot.visibleMap.tiles : [];
  const tileByCoord = new Map(tiles.map((tile) => [`${tile.x},${tile.y}`, tile]));
  return units.filter((unit) => unit.ownerPlayerId === localPlayerId && Number.isInteger(unit.x) && Number.isInteger(unit.y)).map((unit) => ({
    id: text(unit.id),
    name: text(unit.name),
    type: text(unit.type),
    x: unit.x,
    y: unit.y,
    movesRemaining: Number.isInteger(unit.movesRemaining) ? unit.movesRemaining : void 0,
    adjacentTiles: screenAdjacentCoordinates(unit.x, unit.y).map(
      (neighbor) => describeAdjacentTile(neighbor, tileByCoord.get(`${neighbor.x},${neighbor.y}`))
    )
  }));
}
function screenAdjacentCoordinates(x, y) {
  const oddRow = Math.abs(y) % 2 === 1;
  return oddRow ? [
    { direction: "\u5DE6\u4E0A", x, y: y + 1 },
    { direction: "\u53F3\u4E0A", x: x + 1, y: y + 1 },
    { direction: "\u5DE6\u4FA7", x: x - 1, y },
    { direction: "\u53F3\u4FA7", x: x + 1, y },
    { direction: "\u5DE6\u4E0B", x, y: y - 1 },
    { direction: "\u53F3\u4E0B", x: x + 1, y: y - 1 }
  ] : [
    { direction: "\u5DE6\u4E0A", x: x - 1, y: y + 1 },
    { direction: "\u53F3\u4E0A", x, y: y + 1 },
    { direction: "\u5DE6\u4FA7", x: x - 1, y },
    { direction: "\u53F3\u4FA7", x: x + 1, y },
    { direction: "\u5DE6\u4E0B", x: x - 1, y: y - 1 },
    { direction: "\u53F3\u4E0B", x, y: y - 1 }
  ];
}
function describeAdjacentTile(neighbor, tile) {
  const view = { direction: neighbor.direction, x: neighbor.x, y: neighbor.y };
  if (!tile) return view;
  assignText(view, "terrainType", tile.terrainType);
  assignText(view, "featureType", tile.featureType);
  assignText(view, "resourceType", tile.resourceType);
  assignText(view, "improvementType", tile.improvementType);
  assignText(view, "routeType", tile.routeType);
  assignText(view, "districtType", tile.districtType);
  assignBoolean(view, "isFreshWater", tile.isFreshWater);
  assignBoolean(view, "isRiver", tile.isRiver);
  assignBoolean(view, "isHills", tile.isHills);
  assignBoolean(view, "isMountain", tile.isMountain);
  assignBoolean(view, "isWater", tile.isWater);
  if (typeof tile.appeal === "number") view.appeal = tile.appeal;
  if (tile.yields && typeof tile.yields === "object") view.yields = tile.yields;
  return view;
}
function assignText(view, key, value) {
  if (typeof value === "string" && value.length > 0) view[key] = value;
}
function assignBoolean(view, key, value) {
  if (typeof value === "boolean") view[key] = value;
}
function text(value) {
  return typeof value === "string" && value.length > 0 ? value : void 0;
}

// tools/render-map/src/map-data.ts
var coordinateKey = (p) => `${p.x},${p.y}`;
var moduleCurrent = (s, name) => Array.isArray(s.modules) && s.modules.includes(name) && s.moduleStatus?.[name]?.capturedTurn === s.session?.gameTurn;
var records = (v) => Array.isArray(v) ? v.filter((x) => x && typeof x === "object") : [];
function hexDistance(a, b) {
  const cube = (p) => {
    const q = p.x - (p.y - Math.abs(p.y) % 2) / 2;
    return [q, -q - p.y, p.y];
  };
  const ac = cube(a), bc = cube(b);
  return Math.max(...ac.map((value, i) => Math.abs(value - bc[i])));
}
function normalizeCoordinate(s, x, y) {
  const topology = s.extensions?.mapKnowledge;
  if (Number.isInteger(topology?.height) && topology.height > 0) {
    if (topology.wrapY)
      y = (y % topology.height + topology.height) % topology.height;
    else if (y < 0 || y >= topology.height) return void 0;
  }
  if (Number.isInteger(topology?.width) && topology.width > 0) {
    if (topology.wrapX)
      x = (x % topology.width + topology.width) % topology.width;
    else if (x < 0 || x >= topology.width) return void 0;
  }
  return { x, y };
}
function mapCells(s, focus, radius) {
  if (!moduleCurrent(s, "visibleMap")) return [];
  const tiles = new Map(
    records(s.visibleMap?.tiles).map((t) => [coordinateKey(t), t])
  );
  const extension = s.extensions?.mapKnowledge;
  const memory = extension?.sessionId === s.session?.sessionId && extension?.localPlayerId === s.localPlayer?.localPlayerId ? new Map(
    records(extension.tiles).map((t) => [coordinateKey(t), t])
  ) : /* @__PURE__ */ new Map();
  const coordinates = [];
  const seen = /* @__PURE__ */ new Set();
  if (focus && radius !== void 0) {
    for (let y = focus.y + radius; y >= focus.y - radius; y--)
      for (let x = focus.x - radius - 1; x <= focus.x + radius + 1; x++) {
        if (hexDistance({ x, y }, focus) > radius) continue;
        const normalized = normalizeCoordinate(s, x, y);
        if (!normalized || seen.has(coordinateKey(normalized))) continue;
        coordinates.push({ ...normalized, displayX: x, displayY: y });
        seen.add(coordinateKey(normalized));
      }
  } else {
    if (extension?.width > 0 && extension?.height > 0 && extension.width * extension.height <= 1e5) {
      for (let y = extension.height - 1; y >= 0; y--)
        for (let x = 0; x < extension.width; x++)
          coordinates.push({ x, y, displayX: x, displayY: y });
    } else
      for (const t of tiles.values())
        coordinates.push({ x: t.x, y: t.y, displayX: t.x, displayY: t.y });
    const extras = [
      ...moduleCurrent(s, "cities") ? records(s.cities) : [],
      ...moduleCurrent(s, "units") ? records(s.units) : [],
      ...records(s.visibleMap?.worldIndex?.cities),
      ...records(s.visibleMap?.worldIndex?.resources)
    ];
    for (const p of coordinates) seen.add(coordinateKey(p));
    for (const e of extras)
      if (Number.isInteger(e.x) && Number.isInteger(e.y) && !seen.has(coordinateKey(e))) {
        coordinates.push({ x: e.x, y: e.y, displayX: e.x, displayY: e.y });
        seen.add(coordinateKey(e));
      }
  }
  return coordinates.map((p) => {
    const t = tiles.get(coordinateKey(p)), k = memory.get(coordinateKey(p));
    if (t?.visibleNow)
      return {
        ...p,
        visibility: "visible",
        facts: t,
        fieldStatus: k?.fieldStatus ?? {}
      };
    if (t && k?.lastObserved) {
      const old = k.lastObserved;
      return {
        ...p,
        visibility: "remembered",
        facts: old.facts,
        fieldStatus: old.fieldStatus ?? {},
        observedTurn: old.observedTurn,
        observedAt: old.observedAt
      };
    }
    return {
      ...p,
      visibility: t ? "fog" : extension?.width > 0 && extension?.height > 0 && s.visibleMap?.truncated === false && s.visibleMap?.confidence === "confirmed" ? "unexplored" : "missing",
      fieldStatus: {}
    };
  });
}
function paginateCells(cells, columns = 7, rows = 7) {
  if (!cells.length) return [[]];
  const minX = Math.min(...cells.map((c) => c.displayX)), maxY = Math.max(...cells.map((c) => c.displayY));
  const pages = /* @__PURE__ */ new Map();
  for (const cell of cells) {
    const key = `${Math.floor((maxY - cell.displayY) / rows)},${Math.floor((cell.displayX - minX) / columns)}`;
    const group = pages.get(key) ?? [];
    group.push(cell);
    pages.set(key, group);
  }
  return [...pages.entries()].sort(([a], [b]) => {
    const aa = a.split(",").map(Number), bb = b.split(",").map(Number);
    return aa[0] - bb[0] || aa[1] - bb[1];
  }).map(([, page]) => page);
}
function mapPlayers(s) {
  const ids = /* @__PURE__ */ new Set([s.localPlayer.localPlayerId]);
  for (const u of moduleCurrent(s, "units") ? records(s.units) : [])
    ids.add(u.ownerPlayerId);
  for (const c of mapCells(s))
    if (Number.isInteger(c.facts?.ownerPlayerId))
      ids.add(c.facts.ownerPlayerId);
  for (const c of records(s.visibleMap?.worldIndex?.cities))
    if (Number.isInteger(c.ownerPlayerId)) ids.add(c.ownerPlayerId);
  const met = new Map(
    (moduleCurrent(s, "diplomacyPublic") ? records(s.diplomacy?.metPlayers) : []).map((p) => [p.playerId, p])
  );
  const states = new Map(
    (moduleCurrent(s, "cityStates") && s.cityStates?.availability === "available" ? records(s.cityStates.cityStates) : []).map((p) => [p.playerId, p])
  );
  return new Map(
    [...ids].filter(Number.isInteger).sort((a, b) => a - b).map((id) => {
      const own = id === s.localPlayer.localPlayerId, publicPlayer = met.get(id), state = states.get(id);
      const civilizationType = own ? s.localPlayer.civilizationType : publicPlayer?.civilizationType ?? state?.type;
      return [
        id,
        {
          id,
          civilizationType,
          name: own ? civilizationType : publicPlayer?.civilizationType ?? state?.name ?? `P${id}`,
          color: own ? "#216eae" : `hsl(${Math.round(id * 137.508 % 360)},48%,40%)`,
          kind: own ? "own" : publicPlayer ? "major" : state ? "city-state" : "unknown",
          relationship: own ? "self" : publicPlayer?.relationship
        }
      ];
    })
  );
}

// tools/copilot/src/decision-brief.ts
function buildDecisionBrief(snapshot) {
  const localPlayerId = snapshot.localPlayer?.localPlayerId;
  const cities = moduleCurrent(snapshot, "cities") ? arrayOf(snapshot.cities) : [];
  const units = moduleCurrent(snapshot, "units") ? arrayOf(snapshot.units) : [];
  const ownUnits = units.filter((unit) => unit.ownerPlayerId === localPlayerId);
  const visibleUnits = units.filter((unit) => unit.ownerPlayerId !== localPlayerId);
  const gaps = [
    ...domainGaps(snapshot),
    ...mapGaps(snapshot),
    ...sessionGaps(snapshot.session),
    {
      kind: "not-collected",
      subject: "greatWorks",
      effect: "\u5DE8\u4F5C\u548C\u5947\u89C2\u69FD\u4F4D\u672A\u91C7\u96C6\uFF0C\u4E0D\u80FD\u5199\u6210 0 \u4EF6\u6216\u7A7A\u69FD\u3002"
    },
    {
      kind: "partial",
      subject: "diplomacy",
      effect: "\u6218\u4E89\u548C\u516C\u5F00\u5173\u7CFB\u53EA\u8986\u76D6\u5DF2\u9047\u89C1\u7684\u4E3B\u8981\u6587\u660E\uFF0C\u4E0D\u542B\u57CE\u90A6\u3001\u86EE\u65CF\u548C\u672A\u9047\u89C1\u6587\u660E\u3002"
    }
  ];
  const equipped = arrayOf(snapshot.government?.policies).map((policy) => ({
    id: policy.type,
    name: policy.name,
    slotType: policy.slotType
  }));
  if (equipped.some((policy) => policy.slotType === void 0)) {
    gaps.push({
      kind: "not-collected",
      subject: "policySlots",
      effect: "\u5DF2\u88C5\u5907\u653F\u7B56\u7F3A\u5C11\u69FD\u4F4D\uFF0C\u4E0D\u80FD\u65AD\u8A00\u67D0\u5F20\u5361\u4F4D\u4E8E\u7ECF\u6D4E\u69FD\u3001\u519B\u4E8B\u69FD\u6216\u5916\u4EA4\u69FD\u3002"
    });
  }
  return {
    brief: {
      player: {
        id: typeof localPlayerId === "number" ? localPlayerId : void 0,
        leader: text2(snapshot.localPlayer?.leaderType),
        civilization: text2(snapshot.localPlayer?.civilizationType)
      },
      counts: {
        cities: moduleCurrent(snapshot, "cities") ? `${cities.length}/${cities.length}` : "\u672A\u77E5",
        ownUnits: moduleCurrent(snapshot, "units") ? `${ownUnits.length}/${ownUnits.length}` : "\u672A\u77E5",
        visibleForeignUnits: moduleCurrent(snapshot, "units") ? `${visibleUnits.length} \u5F53\u524D\u53EF\u89C1\uFF0C\u672A\u770B\u89C1\u7684\u5355\u4F4D\u4E0D\u5728\u6B64\u5217` : "\u672A\u77E5"
      },
      cities: cities.map(cityRow),
      units: {
        own: ownUnits.map((unit) => unitRow(snapshot, unit, true)),
        visible: visibleUnits.map((unit) => unitRow(snapshot, unit, false))
      },
      research: {
        tech: progressionRow(snapshot.techs),
        civic: progressionRow(snapshot.civics)
      },
      policies: {
        government: text2(snapshot.government?.currentGovernment?.name) ?? text2(snapshot.government?.currentGovernment?.type),
        equipped,
        available: snapshot.government?.availablePolicies,
        slots: snapshot.government?.policySlots,
        canChangePolicies: typeof snapshot.government?.canChangePolicies === "boolean" ? snapshot.government.canChangePolicies : void 0
      },
      governors: moduleCurrent(snapshot, "governors") ? snapshot.governors : void 0,
      trade: moduleCurrent(snapshot, "trade") ? snapshot.trade : void 0,
      cityStates: moduleCurrent(snapshot, "cityStates") ? snapshot.cityStates : void 0,
      economy: pickNumbers(snapshot.economy, ["goldBalance", "goldPerTurn", "faithBalance", "faithPerTurn", "sciencePerTurn", "culturePerTurn"]),
      resources: arrayOf(snapshot.resources?.items).map((item) => ({ id: item.type, name: item.name, amount: item.amount })),
      diplomacy: arrayOf(snapshot.diplomacy?.metPlayers).map((player) => ({
        playerId: player.playerId,
        civilization: player.civilizationType,
        leader: player.leaderType,
        relationship: player.relationship
      })),
      map: {
        exportedTiles: arrayOf(snapshot.visibleMap?.tiles).length,
        truncated: snapshot.visibleMap?.truncated === true,
        tileLimit: typeof snapshot.visibleMap?.tileLimit === "number" ? snapshot.visibleMap.tileLimit : void 0,
        worldCities: arrayOf(snapshot.visibleMap?.worldIndex?.cities).length,
        worldResources: arrayOf(snapshot.visibleMap?.worldIndex?.resources).length
      },
      session: sessionRow(snapshot.session),
      selection: {
        city: snapshot.selection?.city?.status === "selected" ? text2(snapshot.selection.city.id) : void 0,
        unit: snapshot.selection?.unit?.status === "selected" ? text2(snapshot.selection.unit.id) : void 0
      },
      limits: [
        "\u7F3A\u53E3\u91CC\u7684\u4E8B\u9879\u4FDD\u6301\u672A\u77E5\uFF0C\u4E0D\u80FD\u8865\u6210 0\u3001\u7A7A\u6216\u5B89\u5168\u3002",
        "upgradeCost \u4E3A 0 \u53EA\u662F\u8BB0\u5F55\u503C\uFF1A\u4E0D\u662F\u514D\u8D39\u5347\u7EA7\uFF0C\u4E5F\u4E0D\u662F\u5DF2\u7ECF\u5347\u5230\u6700\u9AD8\u7EA7\u3002\u7F3A\u5C11\u8BE5\u5B57\u6BB5\u8868\u793A\u672A\u8BB0\u5F55\u3002",
        "resources \u662F\u5E93\u5B58\u6570\u91CF\uFF0C\u4E0D\u662F\u5883\u5185\u5DF2\u6539\u826F\u7684\u8D44\u6E90\u70B9\u6570\u3002",
        "\u5F53\u524D\u751F\u4EA7\u961F\u5217\u548C\u6587\u660E\u7279\u6027\u4E0D\u662F\u73A9\u5BB6\u5DF2\u7ECF\u9009\u5B9A\u7684\u957F\u671F\u8DEF\u7EBF\u3002",
        "\u51E0\u4F55\u8DDD\u79BB\u4E0D\u662F\u5DF2\u7ECF\u9A8C\u8BC1\u7684\u79FB\u52A8\u6216\u653B\u51FB\u8BB8\u53EF\u3002"
      ]
    },
    gaps
  };
}
function expandCity(snapshot, query) {
  const cities = arrayOf(snapshot.cities);
  const found = matchNamed(cities, query);
  if ("error" in found) return { gap: { kind: "ambiguous", subject: "city", effect: found.error } };
  const index = cities.findIndex((city) => city.id === found.id);
  return {
    detail: {
      kind: "city",
      coverage: `${index + 1}/${cities.length}`,
      city: {
        id: found.id,
        name: found.name,
        x: found.x,
        y: found.y,
        population: found.population,
        housing: found.housing,
        amenities: found.amenities,
        amenitiesNeeded: found.amenitiesNeeded,
        yields: found.yields,
        districts: found.districts,
        buildings: found.buildings,
        currentProduction: found.currentProduction,
        currentProductionProgress: found.currentProductionProgress,
        currentProductionCost: found.currentProductionCost,
        turnsUntilComplete: found.turnsUntilComplete,
        foodStock: found.foodStock,
        foodSurplus: found.foodSurplus,
        underSiege: found.underSiege
      }
    }
  };
}
function expandUnit(snapshot, query) {
  const units = arrayOf(snapshot.units);
  const found = matchNamed(units, query);
  if ("error" in found) return { gap: { kind: "ambiguous", subject: "unit", effect: found.error } };
  const index = units.findIndex((unit) => unit.id === found.id);
  const adjacent = adjacentOwnUnits(snapshot).find((unit) => unit.id === found.id);
  return {
    detail: {
      kind: "unit",
      coverage: `${index + 1}/${units.length}`,
      unit: unitRow(snapshot, found, found.ownerPlayerId === snapshot.localPlayer?.localPlayerId),
      adjacentTiles: adjacent?.adjacentTiles,
      upgradeNote: "upgradeCost \u53EA\u8868\u793A\u8BB0\u5F55\u503C\uFF0C\u4E0D\u8868\u793A\u5DF2\u7ECF\u6EE1\u8DB3\u5347\u7EA7\u76EE\u6807\u3001\u8D44\u6E90\u6216\u91D1\u5E01\u6761\u4EF6\u3002"
    }
  };
}
function cityRow(city) {
  return {
    id: city.id,
    name: city.name,
    x: city.x,
    y: city.y,
    population: city.population,
    production: city.currentProduction?.name ?? city.currentProduction?.type,
    turnsRemaining: city.turnsUntilComplete,
    housingTight: typeof city.housing === "number" && typeof city.population === "number" ? city.population > city.housing : void 0,
    amenitiesTight: typeof city.amenities === "number" && typeof city.amenitiesNeeded === "number" ? city.amenities < city.amenitiesNeeded : void 0
  };
}
function unitRow(snapshot, unit, own) {
  const row = {
    id: unit.id,
    name: unit.name ?? unit.type,
    type: unit.type,
    x: unit.x,
    y: unit.y,
    ownerPlayerId: unit.ownerPlayerId,
    owner: describeOwner(unit.ownerPlayerId, snapshot),
    own,
    damage: unit.damage,
    originalOwner: typeof unit.originalOwnerPlayerId === "number" ? describeOwner(unit.originalOwnerPlayerId, snapshot) : void 0,
    isLevied: unit.isLevied === true,
    levyTurnsRemaining: unit.levyTurnsRemaining,
    combatStrength: unit.combatStrength,
    rangedStrength: unit.rangedStrength,
    combatStrengthMeaning: "combatStrength \u662F\u6EE1\u7F16\u57FA\u7840\u6218\u6597\u529B\u3002damage \u662F\u5DF2\u53D7\u4F24\u5BB3\uFF0C\u4E0D\u80FD\u628A\u53EA\u6709\u57FA\u7840\u6218\u6597\u529B\u5F53\u6210\u6EE1\u8840\u3002"
  };
  if (own) {
    row.movesRemaining = unit.movesRemaining;
    row.maxMoves = unit.maxMoves;
    row.buildCharges = unit.buildCharges;
    row.level = unit.level;
    row.experience = unit.experience;
    row.range = unit.range;
    row.upgradeCost = unit.upgradeCost;
    row.upgradeCostMeaning = upgradeCostMeaning(unit.upgradeCost);
    row.promotions = unit.promotions;
  }
  return row;
}
function describeOwner(playerId, snapshot) {
  if (snapshot && playerId === snapshot.localPlayer?.localPlayerId) {
    return { playerId, kind: "own", name: text2(snapshot.localPlayer?.civilizationType) };
  }
  const met = arrayOf(snapshot?.diplomacy?.metPlayers).find((player) => player.playerId === playerId);
  if (met) {
    return { playerId, kind: "major", name: text2(met.civilizationType) ?? text2(met.leaderType) };
  }
  const state = snapshot?.cityStates?.availability === "available" ? arrayOf(snapshot.cityStates.cityStates).find((p) => p.playerId === playerId) : void 0;
  return state ? { playerId, kind: "city-state", name: text2(state.name) } : { playerId, kind: "unknown" };
}
function upgradeCostMeaning(value) {
  if (value === 0) return "\u8BB0\u5F55\u4E3A 0\u3002\u4E0D\u662F\u514D\u8D39\u5347\u7EA7\uFF0C\u4E5F\u4E0D\u662F\u5DF2\u7ECF\u5347\u5230\u6700\u9AD8\u7EA7\u3002";
  if (typeof value !== "number") return "\u672A\u8BB0\u5F55\u3002";
  return "\u8BB0\u5F55\u7684\u6570\u5B57\uFF0C\u4E0D\u8868\u793A\u8D44\u6E90\u3001\u79D1\u6280\u6216\u91D1\u5E01\u5DF2\u7ECF\u6EE1\u8DB3\u3002";
}
function progressionRow(value) {
  if (!value) return void 0;
  return {
    current: value.current?.name ?? value.current?.type,
    progress: value.currentProgress,
    cost: value.currentCost,
    available: value.available,
    boosts: value.boosts
  };
}
function domainGaps(snapshot) {
  const domains = [["governors", "\u603B\u7763"], ["trade", "\u5546\u8DEF"], ["cityStates", "\u57CE\u90A6\u5173\u7CFB"]];
  return domains.flatMap(([field, label]) => {
    const value = snapshot[field];
    if (!value || typeof value !== "object") {
      return [{ kind: "not-collected", subject: field, effect: `${label}\u672A\u91C7\u96C6\uFF0C\u4E0D\u80FD\u5F53\u6210\u6CA1\u6709\u6216\u5B89\u5168\u3002` }];
    }
    if (value.availability === "unavailable") {
      return [{ kind: "unavailable", subject: field, effect: `${label}\u8FD9\u6B21\u6CA1\u8BFB\u5230\uFF0C\u4E0D\u80FD\u636E\u6B64\u5224\u65AD\u6709\u65E0\u3001\u654C\u5BF9\u6216\u5B89\u5168\u3002` }];
    }
    if (value.availability === "not-applicable") {
      return [{ kind: "not-applicable", subject: field, effect: `${label}\u5728\u5F53\u524D\u89C4\u5219\u4E0B\u4E0D\u9002\u7528\u3002` }];
    }
    return [];
  });
}
function sessionRow(session) {
  return {
    gameTurn: session?.gameTurn,
    ruleset: session?.ruleset,
    gameSpeed: session?.gameSpeed,
    mapSize: session?.mapSize,
    isMultiplayer: session?.isMultiplayer,
    humanPlayerCount: session?.humanPlayerCount
  };
}
function sessionGaps(session) {
  const gaps = [];
  if (!session || looksUnresolved(session.gameSpeed)) {
    gaps.push({ kind: "not-collected", subject: "gameSpeed", effect: "\u6E38\u620F\u901F\u5EA6\u6CA1\u6709\u53EF\u8BFB\u540D\u79F0\uFF0C\u4E0D\u80FD\u628A\u54C8\u5E0C\u6216 UNKNOWN \u5F53\u6210\u6807\u51C6\u3001\u5FEB\u901F\u6216\u53F2\u8BD7\u3002" });
  }
  if (!session || looksUnresolved(session.mapSize)) {
    gaps.push({ kind: "not-collected", subject: "mapSize", effect: "\u5730\u56FE\u5927\u5C0F\u6CA1\u6709\u53EF\u8BFB\u540D\u79F0\u3002" });
  }
  if (typeof session?.humanPlayerCount !== "number") {
    gaps.push({ kind: "not-collected", subject: "humanPlayerCount", effect: "\u4EBA\u7C7B\u5E2D\u4F4D\u6570\u91CF\u672A\u8BB0\u5F55\u3002" });
  }
  return gaps;
}
function looksUnresolved(value) {
  return typeof value !== "string" || value.length === 0 || value.startsWith("UNKNOWN") || /^-?\d+$/.test(value);
}
function mapGaps(snapshot) {
  if (snapshot.visibleMap?.truncated === true) {
    return [{
      kind: "truncated",
      subject: "visibleMap",
      effect: `\u53EF\u89C1\u5730\u56FE\u5DF2\u622A\u65AD\uFF0C\u4E0A\u9650 ${snapshot.visibleMap.tileLimit ?? "\u672A\u77E5"}\u3002\u4E0D\u80FD\u628A\u5DF2\u89C1\u57CE\u5E02\u6216\u5355\u4F4D\u8BF4\u6210\u5B8C\u6574\u6218\u573A\u3002`
    }];
  }
  if (!Array.isArray(snapshot.visibleMap?.tiles)) {
    return [{ kind: "not-collected", subject: "visibleMap", effect: "\u5730\u56FE\u672A\u91C7\u96C6\u3002\u94FA\u57CE\u3001\u79FB\u52A8\u548C\u6218\u7EBF\u9700\u8981 --map\u3002" }];
  }
  return [];
}
function matchNamed(entities, value) {
  const exactId = entities.find((entity) => entity.id === value);
  if (exactId) return exactId;
  const exactName = entities.filter((entity) => entity.name === value);
  if (exactName.length === 1) return exactName[0];
  const contains = entities.filter((entity) => typeof entity.name === "string" && entity.name.includes(value));
  if (contains.length === 1) return contains[0];
  const matched = exactName.length > 1 ? exactName : contains;
  if (matched.length > 1) return { error: `\u300C${value}\u300D\u5BF9\u5E94\u591A\u4E2A\u76EE\u6807\uFF1A${matched.map(entityLabel).join("\uFF1B")}` };
  return { error: `\u627E\u4E0D\u5230\u300C${value}\u300D\u3002\u53EF\u9009\uFF1A${entities.map(entityLabel).join("\uFF1B") || "\u65E0"}` };
}
function entityLabel(entity) {
  return `${entity.name ?? entity.type ?? "\u672A\u547D\u540D"} id=${entity.id ?? "?"} (${entity.x},${entity.y}) owner=${entity.ownerPlayerId ?? "?"}`;
}
function pickNumbers(source, keys) {
  const picked = {};
  for (const key of keys) {
    if (typeof source?.[key] === "number") picked[key] = source[key];
  }
  return picked;
}
function arrayOf(value) {
  return Array.isArray(value) ? value.filter((item) => item && typeof item === "object") : [];
}
function text2(value) {
  return typeof value === "string" && value.length > 0 ? value : void 0;
}

// tools/copilot/src/map-view.ts
import { mkdir as mkdir2, writeFile as writeFile3 } from "node:fs/promises";
import { createHash as createHash2 } from "node:crypto";
import path4 from "node:path";

// tools/render-map/src/atlas.ts
import assert from "node:assert/strict";

// tools/render-map/src/icons.ts
import { createHash } from "node:crypto";
import { mkdir, readFile as readFile2, rename, writeFile as writeFile2 } from "node:fs/promises";
import os2 from "node:os";
import path3 from "node:path";
var fixed = {
  YIELD_FOOD: ["Civ6Food.png", "\u98DF\u7269"],
  YIELD_PRODUCTION: ["Civ6Production.png", "\u751F\u4EA7"],
  YIELD_GOLD: ["Civ6Gold.png", "\u91D1\u5E01"],
  YIELD_SCIENCE: ["Civ6Science.png", "\u79D1\u6280"],
  YIELD_CULTURE: ["Civ6Culture.png", "\u6587\u5316"],
  YIELD_FAITH: ["Civ6Faith.png", "\u4FE1\u4EF0"],
  damage: ["Damage (Civ6).png", "\u5DF2\u53D7\u4F24\u5BB3"],
  moves: ["Civ6Movement.png", "\u79FB\u52A8\u529B"],
  range: ["Civ6Range.png", "\u5C04\u7A0B"],
  charges: ["Build charges (Civ6).png", "\u5EFA\u9020\u6B21\u6570"],
  UNIT_MAN_AT_ARMS: ["Man-At-Arms icon (Civ6).png", "\u62AB\u7532\u6218\u58EB"],
  DISTRICT_THEATER: ["Theater Square (Civ6).png", "\u5267\u9662\u5E7F\u573A"],
  DISTRICT_WONDER: ["Wonder (Civ6).png", "\u5947\u89C2"]
};
var civNames = {
  AMERICA: "American",
  ARABIA: "Arabian",
  AUSTRALIA: "Australian",
  AZTEC: "Aztec",
  BABYLON_STK: "Babylonian",
  BRAZIL: "Brazilian",
  BYZANTIUM: "Byzantine",
  CANADA: "Canadian",
  CHINA: "Chinese",
  CREE: "Cree",
  EGYPT: "Egyptian",
  ENGLAND: "English",
  ETHIOPIA: "Ethiopian",
  FRANCE: "French",
  GAUL: "Gallic",
  GEORGIA: "Georgian",
  GERMANY: "German",
  GRAN_COLOMBIA: "Gran Colombian",
  GREECE: "Greek",
  HUNGARY: "Hungarian",
  INCA: "Incan",
  INDIA: "Indian",
  INDONESIA: "Indonesian",
  JAPAN: "Japanese",
  KHMER: "Khmer",
  KONGO: "Kongolese",
  KOREA: "Korean",
  MACEDON: "Macedonian",
  MALI: "Malian",
  MAPUCHE: "Mapuche",
  MAORI: "M\u0101ori",
  MAYA: "Mayan",
  MONGOLIA: "Mongolian",
  NETHERLANDS: "Dutch",
  NORWAY: "Norwegian",
  NUBIA: "Nubian",
  OTTOMAN: "Ottoman",
  PERSIA: "Persian",
  PHOENICIA: "Phoenician",
  POLAND: "Polish",
  PORTUGAL: "Portuguese",
  ROME: "Roman",
  RUSSIA: "Russian",
  SCOTLAND: "Scottish",
  SCYTHIA: "Scythian",
  SPAIN: "Spanish",
  SUMERIA: "Sumerian",
  SWEDEN: "Swedish",
  VIETNAM: "Vietnamese",
  ZULU: "Zulu"
};
var names = {
  GRASS: "\u8349\u539F",
  PLAINS: "\u5E73\u539F",
  DESERT: "\u6C99\u6F20",
  TUNDRA: "\u51BB\u571F",
  SNOW: "\u96EA\u5730",
  COAST: "\u6D77\u5CB8",
  OCEAN: "\u6D77\u6D0B",
  FOREST: "\u68EE\u6797",
  JUNGLE: "\u96E8\u6797",
  MARSH: "\u6CBC\u6CFD",
  RICE: "\u6C34\u7A3B",
  WHEAT: "\u5C0F\u9EA6",
  IRON: "\u94C1",
  HORSES: "\u9A6C",
  FISH: "\u9C7C",
  COTTON: "\u68C9\u82B1",
  INCENSE: "\u718F\u9999",
  MAIZE: "\u7389\u7C73",
  CATTLE: "\u725B",
  STONE: "\u77F3\u5934",
  BANANAS: "\u9999\u8549",
  DEER: "\u9E7F",
  SHEEP: "\u7F8A",
  COPPER: "\u94DC",
  COAL: "\u7164",
  OIL: "\u77F3\u6CB9",
  NITER: "\u785D\u77F3",
  ALUMINUM: "\u94DD",
  URANIUM: "\u94C0",
  CRABS: "\u8783\u87F9",
  TURTLES: "\u6D77\u9F9F",
  WHALES: "\u9CB8\u9C7C",
  SALT: "\u76D0",
  COFFEE: "\u5496\u5561",
  COCOA: "\u53EF\u53EF",
  SUGAR: "\u7CD6",
  SPICES: "\u9999\u6599",
  DYES: "\u67D3\u6599",
  SILK: "\u4E1D\u7EF8",
  TEA: "\u8336\u53F6",
  TOBACCO: "\u70DF\u8349",
  WINE: "\u8461\u8404\u9152",
  MARBLE: "\u5927\u7406\u77F3",
  MERCURY: "\u6C5E",
  JADE: "\u7389",
  PEARLS: "\u73CD\u73E0",
  DIAMONDS: "\u94BB\u77F3",
  SILVER: "\u94F6",
  GOLD: "\u91D1",
  IVORY: "\u8C61\u7259",
  FURS: "\u6BDB\u76AE",
  TRUFFLES: "\u677E\u9732",
  CITRUS: "\u67D1\u6A58",
  GYPSUM: "\u77F3\u818F",
  AMBER: "\u7425\u73C0",
  FARM: "\u519C\u573A",
  MINE: "\u77FF\u5C71",
  FISHING_BOATS: "\u6E14\u8239",
  PASTURE: "\u7267\u573A",
  PLANTATION: "\u79CD\u690D\u56ED",
  QUARRY: "\u91C7\u77F3\u573A",
  LUMBER_MILL: "\u4F10\u6728\u573A",
  CAMP: "\u8425\u5730",
  FORT: "\u5821\u5792",
  CITY_CENTER: "\u5E02\u4E2D\u5FC3",
  CAMPUS: "\u5B66\u9662",
  HOLY_SITE: "\u5723\u5730",
  COMMERCIAL_HUB: "\u5546\u4E1A\u4E2D\u5FC3",
  HARBOR: "\u6E2F\u53E3",
  INDUSTRIAL_ZONE: "\u5DE5\u4E1A\u533A",
  ENCAMPMENT: "\u519B\u8425",
  AQUEDUCT: "\u6C34\u6E20",
  DAM: "\u5824\u575D",
  CANAL: "\u8FD0\u6CB3",
  ENTERTAINMENT_COMPLEX: "\u5A31\u4E50\u4E2D\u5FC3",
  NEIGHBORHOOD: "\u793E\u533A",
  SPACEPORT: "\u5B87\u822A\u4E2D\u5FC3",
  AERODROME: "\u822A\u7A7A\u6E2F",
  PRESERVE: "\u4FDD\u62A4\u533A",
  GOVERNMENT: "\u5E02\u653F\u5E7F\u573A",
  DIPLOMATIC_QUARTER: "\u5916\u4EA4\u533A",
  ARCHER: "\u5F13\u7BAD\u624B",
  BUILDER: "\u5EFA\u9020\u8005",
  SETTLER: "\u5F00\u62D3\u8005",
  WARRIOR: "\u52C7\u58EB",
  SWORDSMAN: "\u5251\u5BA2",
  HEAVY_CHARIOT: "\u91CD\u578B\u6218\u8F66",
  CROSSBOWMAN: "\u5F29\u624B",
  SCOUT: "\u4FA6\u5BDF\u5175",
  TRADER: "\u5546\u4EBA",
  KNIGHT: "\u9A91\u58EB",
  CATAPULT: "\u77F3\u5F29",
  GALLEY: "\u6868\u5E06\u8239",
  QUADRIREME: "\u56DB\u6BB5\u5E06\u8239",
  SLINGER: "\u6295\u77F3\u5175",
  SPEARMAN: "\u67AA\u5175",
  PIKEMAN: "\u957F\u77DB\u5175",
  MUSKETMAN: "\u706B\u67AA\u624B",
  FRANCE: "\u6CD5\u56FD",
  INDONESIA: "\u5370\u5EA6\u5C3C\u897F\u4E9A",
  AMERICA: "\u7F8E\u56FD",
  BRAZIL: "\u5DF4\u897F",
  ETHIOPIA: "\u57C3\u585E\u4FC4\u6BD4\u4E9A",
  CHINA: "\u4E2D\u56FD",
  ROME: "\u7F57\u9A6C",
  GREECE: "\u5E0C\u814A",
  BABYLON_STK: "\u5DF4\u6BD4\u4F26",
  JAPAN: "\u65E5\u672C",
  ENGLAND: "\u82F1\u56FD",
  GERMANY: "\u5FB7\u56FD",
  RUSSIA: "\u4FC4\u7F57\u65AF",
  INDIA: "\u5370\u5EA6",
  ARABIA: "\u963F\u62C9\u4F2F",
  EGYPT: "\u57C3\u53CA",
  SUMERIA: "\u82CF\u7F8E\u5C14",
  SCYTHIA: "\u65AF\u57FA\u6CF0",
  NORWAY: "\u632A\u5A01",
  SPAIN: "\u897F\u73ED\u7259",
  KONGO: "\u521A\u679C",
  AZTEC: "\u963F\u5179\u7279\u514B",
  KOREA: "\u671D\u9C9C",
  MONGOLIA: "\u8499\u53E4",
  PORTUGAL: "\u8461\u8404\u7259"
};
function iconDefinition(field) {
  if (fixed[field]) return { title: fixed[field][0], label: fixed[field][1] };
  const match = field.match(
    /^(RESOURCE|IMPROVEMENT|DISTRICT|UNIT|CIVILIZATION)_(.+)$/
  );
  if (!match) return { label: field };
  const [, kind, raw] = match, id = raw;
  const titleName = kind === "CIVILIZATION" ? civNames[id] : id.toLowerCase().split("_").map((x) => x[0].toUpperCase() + x.slice(1)).join(" ");
  return {
    title: titleName ? `${titleName}${kind === "UNIT" ? " icon" : ""} (Civ6).png` : void 0,
    label: names[id] ?? titleName ?? id
  };
}
function mapLabel(field) {
  return field ? iconDefinition(field).label : "?";
}
var PNG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
var validPng = (b) => b.length >= 24 && b.subarray(0, 8).equals(PNG) && b.readUInt32BE(16) > 0 && b.readUInt32BE(16) <= 1024 && b.readUInt32BE(20) > 0 && b.readUInt32BE(20) <= 1024;
var MAX_IMAGE_BYTES = 1024 * 1024;
async function boundedResponse(response, limit) {
  if (!response.ok || !response.body)
    throw new Error(`Icon HTTP ${response.status}`);
  const chunks = [];
  let total = 0;
  const reader = response.body.getReader();
  try {
    for (; ; ) {
      const r = await reader.read();
      if (r.done) break;
      total += r.value.length;
      if (total > limit) throw new Error("Icon response exceeds size limit");
      chunks.push(r.value);
    }
  } finally {
    await reader.cancel().catch(() => {
    });
    reader.releaseLock();
  }
  return Buffer.concat(chunks);
}
async function resolveMapIcons(fields, options2 = {}) {
  const cache = options2.cacheDir ?? process.env.CIV6_COPILOT_ICON_CACHE ?? path3.join(os2.homedir(), ".cache", "civ6-ai-copilot", "icons");
  const fetcher = options2.fetcher ?? fetch, output = /* @__PURE__ */ new Map(), pending = [];
  const safeFields = [...new Set(fields)].filter(
    (x) => /^[A-Za-z0-9_]+$/.test(x)
  );
  await mkdir(cache, { recursive: true });
  for (const field of safeFields) {
    const def = iconDefinition(field);
    output.set(field, { field, label: def.label });
    try {
      const b = await readFile2(path3.join(cache, `${field}.png`));
      if (b.length > MAX_IMAGE_BYTES || !validPng(b))
        throw new Error("invalid cached icon");
      const meta = JSON.parse(
        await readFile2(path3.join(cache, `${field}.json`), "utf8")
      );
      const sha256 = createHash("sha256").update(b).digest("hex");
      if (meta.sha256 !== sha256) throw new Error("icon hash mismatch");
      output.set(field, {
        field,
        label: def.label,
        uri: `data:image/png;base64,${b.toString("base64")}`,
        source: meta.source,
        sha256
      });
      continue;
    } catch {
    }
    if (def.title) pending.push(field);
  }
  if (options2.network === false || process.env.CIV6_COPILOT_OFFLINE === "1" || !pending.length)
    return output;
  const deadline = AbortSignal.timeout(options2.timeoutMs ?? 15e3);
  const resolved = /* @__PURE__ */ new Map();
  for (let start = 0; start < pending.length; start += 40) {
    const part = pending.slice(start, start + 40), titles = part.map((f) => `File:${iconDefinition(f).title}`);
    const q = new URLSearchParams({
      action: "query",
      titles: titles.join("|"),
      prop: "imageinfo",
      iiprop: "url",
      format: "json",
      redirects: "1"
    });
    try {
      const b = await boundedResponse(
        await fetcher(`https://civilization.fandom.com/api.php?${q}`, {
          signal: deadline
        }),
        2 * MAX_IMAGE_BYTES
      );
      const data = JSON.parse(b.toString("utf8"));
      const aliases = /* @__PURE__ */ new Map();
      for (const n of [
        ...data.query?.normalized ?? [],
        ...data.query?.redirects ?? []
      ])
        aliases.set(n.from, n.to);
      for (const f of part) {
        let title = `File:${iconDefinition(f).title}`;
        for (let i = 0; i < 4 && aliases.has(title); i++)
          title = aliases.get(title);
        const page = Object.values(data.query?.pages ?? {}).find(
          (p) => p.title === title
        );
        const url = page?.imageinfo?.[0]?.url;
        if (typeof url === "string") resolved.set(f, url);
      }
    } catch {
    }
  }
  const jobs = [...resolved.entries()];
  let cursor = 0;
  await Promise.all(
    Array.from({ length: Math.min(4, jobs.length) }, async () => {
      while (cursor < jobs.length) {
        const [field, source] = jobs[cursor++];
        try {
          const u = new URL(source);
          if (u.protocol !== "https:" || u.hostname !== "static.wikia.nocookie.net" || !u.pathname.startsWith("/civilization/"))
            continue;
          u.pathname = u.pathname.replace(
            /\/revision\/.*$/,
            "/revision/latest/scale-to-width-down/96"
          );
          u.search = "?format=png";
          const response = await fetcher(u, {
            signal: deadline,
            redirect: "error"
          });
          const b = await boundedResponse(response, MAX_IMAGE_BYTES);
          if (!validPng(b)) continue;
          const sha256 = createHash("sha256").update(b).digest("hex");
          const stamp = `${process.pid}-${Date.now()}-${cursor}`;
          const target = path3.join(cache, field);
          await writeFile2(`${target}.${stamp}.tmp`, b);
          await rename(`${target}.${stamp}.tmp`, `${target}.png`);
          await writeFile2(
            `${target}.${stamp}.json.tmp`,
            JSON.stringify({
              source,
              sha256,
              downloadedAt: (/* @__PURE__ */ new Date()).toISOString()
            })
          );
          await rename(`${target}.${stamp}.json.tmp`, `${target}.json`);
          output.set(field, {
            field,
            label: iconDefinition(field).label,
            uri: `data:image/png;base64,${b.toString("base64")}`,
            source,
            sha256
          });
        } catch {
        }
      }
    })
  );
  return output;
}

// tools/render-map/src/atlas.ts
function renderAtlasSvg(s, options2) {
  const o = { view: options2.layer, title: options2.title }, overview = options2.layer === "overview", radius = options2.radius ?? 3;
  const focus = options2.focus ?? {};
  const cells = options2.cells, cellByKey = new Map(cells.map((c) => [coordinateKey(c), c]));
  const scope = cells;
  const scopeKeys = new Set(scope.map(coordinateKey));
  const rawUnits = moduleCurrent(s, "units") ? records(s.units) : [];
  const ownCities = moduleCurrent(s, "cities") ? records(s.cities) : [];
  const cities = [
    ...ownCities,
    ...records(s.visibleMap?.worldIndex?.cities).filter(
      (c) => !ownCities.some((o2) => coordinateKey(o2) === coordinateKey(c))
    )
  ];
  const localId = s.localPlayer.localPlayerId;
  const tm = new Map(
    cells.filter(
      (c) => c.visibility !== "missing" && c.visibility !== "unexplored"
    ).map((c) => [
      coordinateKey(c),
      {
        ...c.facts ?? { x: c.x, y: c.y },
        visibleNow: c.visibility === "visible" || c.visibility === "remembered",
        historical: c.visibility === "remembered",
        observedTurn: c.observedTurn,
        fieldStatus: c.fieldStatus
      }
    ])
  );
  const rawTiles = [...tm.values()];
  const cm = new Map(
    cities.map((c, i) => [coordinateKey(c), { ...c, marker: `C${i + 1}` }])
  );
  const unitMarkers = /* @__PURE__ */ new Map();
  let ownCount = 0, foreignCount = 0;
  for (const u of rawUnits)
    unitMarkers.set(
      u.id,
      u.ownerPlayerId === localId ? `U${++ownCount}` : `V${++foreignCount}`
    );
  const um = /* @__PURE__ */ new Map();
  for (const u of rawUnits) {
    const a = um.get(coordinateKey(u)) ?? [];
    a.push(u);
    um.set(coordinateKey(u), a);
  }
  const includedUnits = rawUnits.filter((u) => scopeKeys.has(coordinateKey(u))), includedCities = cities.filter((c) => scopeKeys.has(coordinateKey(c)));
  const visible = cells.filter((c) => c.visibility === "visible").length, fog = cells.filter(
    (c) => c.visibility === "fog" || c.visibility === "remembered"
  ).length, missing = cells.filter((c) => c.visibility === "missing").length;
  const extent = {
    minX: cells.length ? Math.min(...cells.map((c) => c.displayX)) : 0,
    maxX: cells.length ? Math.max(...cells.map((c) => c.displayX)) : 0,
    minY: cells.length ? Math.min(...cells.map((c) => c.displayY)) : 0,
    maxY: cells.length ? Math.max(...cells.map((c) => c.displayY)) : 0
  };
  const assetUris = /* @__PURE__ */ new Map(), labels = {}, missingIcons = /* @__PURE__ */ new Set();
  for (const [field, icon2] of options2.icons) {
    if (icon2.uri) assetUris.set(field, icon2.uri);
    labels[field] = icon2.label;
  }
  const players = mapPlayers(s);
  const esc = (s2) => String(s2).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  const text5 = (x, y, s2, size = 15, color = "#344959", bold = 500, anchor = "start") => `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${bold}" text-anchor="${anchor}">${esc(s2)}</text>`;
  const R = overview ? Math.max(
    2,
    Math.min(
      22,
      940 / ((extent.maxX - extent.minX + 1.5) * Math.sqrt(3)),
      840 / (1.5 * (extent.maxY - extent.minY) + 2)
    )
  ) : 74, W = Math.sqrt(3) * R;
  const pt = (t) => {
    const c = cellByKey.get(coordinateKey(t));
    const x = c?.displayX ?? t.x, y = c?.displayY ?? t.y;
    return {
      x: 94 + (x - extent.minX + Math.abs(y) % 2 * 0.5) * W,
      y: 139 + R + (extent.maxY - y) * R * 1.5
    };
  };
  const verts = (p, r = R) => Array.from({ length: 6 }, (_, i) => {
    const a = (i * 60 - 30) * Math.PI / 180;
    return [p.x + r * Math.cos(a), p.y + r * Math.sin(a)];
  });
  const hex = (p, r = R) => verts(p, r).map((a) => a.join(",")).join(" ");
  const icon = (field, x, y, size = 22, opacity = 1) => {
    if (!assetUris.has(field)) {
      missingIcons.add(field);
      return `<rect x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" rx="3" fill="#fff" stroke="#647784"/>` + text5(
        x,
        y + 4,
        mapLabel(field).slice(0, 3),
        Math.min(size * 0.32, 11),
        "#415663",
        700,
        "middle"
      );
    }
    return `<image data-field="${esc(field)}" x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" opacity="${opacity}" href="${assetUris.get(field)}"/>`;
  };
  const badge = (id, x, y, size = 18, withId = true) => {
    const p = players.get(id);
    if (!p) return text5(x, y + 4, "?", 14, "#677886", 600, "middle");
    let out = p.civilizationType && assetUris.has(p.civilizationType) ? icon(p.civilizationType, x, y, size) : `<circle cx="${x}" cy="${y}" r="${size / 2}" fill="white" stroke="${p.color}" stroke-width="2"/>` + text5(
      x,
      y + 4,
      p.civilizationType ? mapLabel(p.civilizationType).slice(0, 2) : "?",
      p.civilizationType ? 9 : 12,
      p.color,
      700,
      "middle"
    );
    if (withId)
      out += text5(x + size / 2 + 3, y + 5, `P${id}`, 12, p.color, 700);
    return out;
  };
  const drawnGlyphs = /* @__PURE__ */ new Map();
  function glyph(kind, x, y, size = 18, color = "#527555") {
    const shapes = {
      hill: "M-15 8Q-6-10 0 1Q8-9 15 8Z",
      mountain: "M-16 11L-5-14 3 0 10-9 18 11Z",
      forest: "M-8-13L-17 3H-11L-17 11H2L-4 3H1Z M9-9L2 3H6L1 11H20L14 3H18Z",
      fresh: "M0-14Q-11 0-10 5A10 10 0 0 0 10 5Q11 0 0-14Z",
      flood: "M-17-4Q-8-13 0-4T17-4 M-17 6Q-8-3 0 6T17 6",
      volcano: "M-17 12L-5-8 5-8 17 12Z M-5-14L-8-21 M3-14L8-20",
      marsh: "M-15 10H15 M-6 8V-10 M-6-3L-13-8 M6 8V-15 M6-4L13-10",
      road: "M-15-3H15 M-15 3H15",
      wonder: "M0-15L4-4 16-4 7 3 10 15 0 8-10 15-7 3-16-4-4-4Z"
    };
    const d = shapes[kind === "jungle" ? "forest" : kind];
    if (!d) return "";
    drawnGlyphs.set(kind, color);
    return `<g transform="translate(${x},${y}) scale(${size / 32})"><path d="${d}" fill="${["hill", "mountain", "forest", "jungle", "fresh", "wonder"].includes(kind) ? color : "none"}" stroke="${color}" stroke-width="2.2" stroke-linejoin="round"/></g>`;
  }
  function terrainColor(t) {
    if (!t) return "#f6f7f8";
    if (!t.visibleNow) return "#e3e6e8";
    if (t.isWater) return "#dcecf6";
    if (t.isMountain) return "#d9dce0";
    const a = t.terrainType ?? "";
    if (a.includes("SNOW")) return "#eff2f3";
    if (a.includes("TUNDRA")) return "#e0e9e3";
    if (a.includes("DESERT")) return "#f4e5c3";
    if (a.includes("PLAINS")) return "#ecebcf";
    return "#e0edd6";
  }
  function tileBase(q) {
    const p = pt(q), t = tm.get(coordinateKey(q));
    let a = `<g data-tile="${coordinateKey(q)}"><polygon points="${hex(p)}" fill="${terrainColor(t)}" stroke="#b3c0c8" stroke-width="${overview ? 0.6 : 1.25}"/>`;
    if (!t)
      a += `<polygon points="${hex(p)}" fill="${cellByKey.get(coordinateKey(q))?.visibility === "unexplored" ? "#ccd6df" : "url(#missing)"}"/>`;
    else if (!t.visibleNow || t.historical)
      a += `<polygon points="${hex(p)}" fill="url(#fog)"/>`;
    if (!overview) {
      a += text5(p.x, p.y - 57, coordinateKey(q), 12, "#5b7080", 600, "middle");
      if (!t || !t.visibleNow)
        a += text5(p.x, p.y + 2, "?", 26, "#7a8992", 600, "middle") + text5(
          p.x,
          p.y + 27,
          t ? "\u8FF7\u96FE" : cellByKey.get(coordinateKey(q))?.visibility === "unexplored" ? "\u672A\u63A2\u7D22" : "\u7F3A\u6D4B",
          12,
          "#647986",
          500,
          "middle"
        );
      else if (t.ownerPlayerId !== void 0)
        a += badge(t.ownerPlayerId, p.x - 22, p.y - 38, 18);
      else
        a += text5(
          p.x - 22,
          p.y - 34,
          t.fieldStatus?.ownerPlayerId === "empty" ? "\u2205" : "?",
          14,
          "#6c7f8a",
          700,
          "middle"
        );
    }
    return a + "</g>";
  }
  function neighbors(t) {
    const a = t.y & 1;
    return [
      { x: t.x + 1, y: t.y },
      { x: t.x + a, y: t.y - 1 },
      { x: t.x + a - 1, y: t.y - 1 },
      { x: t.x - 1, y: t.y },
      { x: t.x + a - 1, y: t.y + 1 },
      { x: t.x + a, y: t.y + 1 }
    ];
  }
  function borders() {
    let a = "";
    for (const q of scope) {
      const t = tm.get(coordinateKey(q));
      if (!t?.visibleNow || t.ownerPlayerId === void 0) continue;
      const v = verts(pt(q), R - (overview ? 2 : 5)), p = players.get(t.ownerPlayerId);
      neighbors(q).forEach((n, i) => {
        const normalized = normalizeCoordinate(s, n.x, n.y);
        const nt = normalized ? tm.get(coordinateKey(normalized)) : void 0;
        if (nt?.visibleNow && nt.ownerPlayerId === t.ownerPlayerId) return;
        const certain = nt?.visibleNow && !nt.historical && !t.historical && (nt.ownerPlayerId !== void 0 || nt.fieldStatus?.ownerPlayerId === "empty");
        a += `<path d="M${v[i].join(" ")}L${v[(i + 1) % 6].join(" ")}" fill="none" stroke="${p.color}" stroke-width="${overview ? 1.8 : 3}" ${certain ? "" : 'stroke-dasharray="4 3"'}/>`;
      });
    }
    return a;
  }
  function riverEdges() {
    let a = "";
    for (const q of scope) {
      const t = tm.get(coordinateKey(q));
      if (!t?.visibleNow) continue;
      const v = verts(pt(q));
      for (const [field, color, width] of [
        ["riverEdges", "#1687b2", overview ? 1.5 : 3.8],
        ["cliffEdges", "#5d626b", overview ? 1.6 : 4.5]
      ])
        for (const edge of t[field] ?? []) {
          const i = { W: 0, NW: 1, NE: 2 }[edge];
          assert.notEqual(i, void 0);
          a += `<line data-edge-source="${coordinateKey(t)}:${edge}" x1="${v[i][0]}" y1="${v[i][1]}" x2="${v[i + 1][0]}" y2="${v[i + 1][1]}" stroke="${color}" stroke-width="${width}" ${field === "cliffEdges" ? 'stroke-dasharray="2 3"' : ""} stroke-linecap="round"/>`;
        }
    }
    return a;
  }
  const yy = [
    "YIELD_FOOD",
    "YIELD_PRODUCTION",
    "YIELD_GOLD",
    "YIELD_SCIENCE",
    "YIELD_CULTURE",
    "YIELD_FAITH"
  ];
  function localTile(q) {
    const t = tm.get(coordinateKey(q)) ?? {};
    if (!t.visibleNow && !(o.view === "operations" && (cm.has(coordinateKey(q)) || um.has(coordinateKey(q)))))
      return "";
    const p = pt(q);
    let a = "";
    if (t.isMountain) a += glyph("mountain", p.x, p.y - 20, 22, "#627079");
    else if (t.isHills)
      a += glyph(
        "hill",
        p.x - (t.featureType ? 16 : 0),
        p.y - 18,
        18,
        "#8b7f60"
      );
    if (t.featureType?.includes("FLOODPLAINS"))
      a += glyph("flood", p.x, p.y - 20, 21, "#7c9675");
    else if (t.featureType === "FEATURE_JUNGLE")
      a += glyph("jungle", p.x + (t.isHills ? 8 : 0), p.y - 20, 21, "#365f47");
    else if (t.featureType === "FEATURE_FOREST")
      a += glyph("forest", p.x + (t.isHills ? 8 : 0), p.y - 20, 21);
    else if (t.featureType === "FEATURE_VOLCANO")
      a += glyph("volcano", p.x, p.y - 20, 20, "#9d6e53");
    else if (t.featureType === "FEATURE_MARSH")
      a += glyph("marsh", p.x, p.y - 20, 20);
    else if (t.isNaturalWonder)
      a += glyph("wonder", p.x, p.y - 20, 22, "#b18926");
    if (t.isFreshWater) a += glyph("fresh", p.x - 51, p.y - 17, 15, "#1687b2");
    if (t.resourceType) a += icon(t.resourceType, p.x + 40, p.y - 26, 27);
    const city = cm.get(coordinateKey(q)), here = um.get(coordinateKey(q)) ?? [];
    if (o.view === "yields") {
      yy.forEach((k, i) => {
        const v = t.yields?.[k], x = p.x - 47 + i % 3 * 43, y = p.y + 8 + Math.floor(i / 3) * 27;
        a += icon(k, x, y, 20, v === void 0 ? 0.32 : 1) + text5(
          x + 13,
          y + 6,
          v === void 0 ? "?" : Number.isInteger(v) ? v : Number(v.toFixed(1)),
          16,
          v === void 0 ? "#7b8891" : "#203647",
          v === void 0 ? 400 : 700
        );
      });
      if (city)
        a += text5(p.x, p.y + 64, city.name, 13, "#235c97", 700, "middle");
    } else {
      if (here.length) {
        here.slice(0, 3).forEach((u, i) => {
          const x = p.x + (i - (Math.min(here.length, 3) - 1) / 2) * 43, color = players.get(u.ownerPlayerId).color;
          a += `<rect x="${x - 16}" y="${p.y - 7}" width="32" height="32" rx="3" fill="white" stroke="${color}" stroke-width="2"/>` + icon(u.type, x, p.y + 9, 28) + badge(u.ownerPlayerId, x + 14, p.y + 23, 13, false) + text5(x, p.y + 39, unitMarkers.get(u.id), 11, color, 700, "middle");
        });
        if (here.length > 3)
          a += text5(p.x + 40, p.y - 22, `+${here.length - 3}`, 12);
      }
      const fac = t.districtType ?? t.improvementType;
      if (fac)
        a += icon(
          fac,
          p.x - (here.length ? 12 : 0),
          p.y + (here.length ? 53 : 8),
          here.length ? 21 : 34
        );
      if (t.routeType)
        a += glyph(
          "road",
          p.x + (here.length ? 16 : 0),
          p.y + 53,
          19,
          "#947245"
        );
      if (city)
        a += text5(
          p.x + (here.length ? 25 : 0),
          p.y + (here.length ? 59 : 44),
          city.marker,
          12,
          "#235c97",
          700,
          "middle"
        );
      if (!here.length && !fac)
        a += text5(
          p.x,
          p.y + 12,
          t.fieldStatus?.districtType === "empty" && t.fieldStatus?.improvementType === "empty" ? "\u2205" : "?",
          16,
          "#8d969c",
          400,
          "middle"
        );
    }
    if (t.historical)
      a += text5(
        p.x + 39,
        p.y - 42,
        `T${t.observedTurn}`,
        11,
        "#5b586a",
        700,
        "middle"
      );
    return `<g data-content="${coordinateKey(q)}">${a}</g>`;
  }
  function overviewObjects() {
    let a = "";
    for (const q of scope) {
      const t = tm.get(coordinateKey(q));
      if (t?.visibleNow) {
        const p = pt(q);
        if (t.isMountain)
          a += glyph("mountain", p.x, p.y, Math.max(4, R), "#627079");
        else if (t.isHills)
          a += glyph("hill", p.x, p.y, Math.max(4, R * 0.8), "#8b7f60");
        if (t.featureType === "FEATURE_FOREST" || t.featureType === "FEATURE_JUNGLE")
          a += glyph("forest", p.x, p.y, Math.max(4, R * 0.8));
      }
    }
    for (const r of records(s.visibleMap?.worldIndex?.resources)) {
      if (scopeKeys.has(coordinateKey(r))) {
        const p = pt(r);
        a += icon(r.resourceType, p.x, p.y, Math.max(8, Math.min(18, R)));
      }
    }
    for (const c of includedCities) {
      const p = pt(c);
      a += icon("DISTRICT_CITY_CENTER", p.x, p.y, 22) + text5(
        p.x + 13,
        p.y - 7,
        `${cm.get(coordinateKey(c))?.marker} ${c.name}`,
        14,
        "#234f7c",
        700
      );
    }
    for (const q of scope) {
      const t = tm.get(coordinateKey(q));
      if (t?.visibleNow && t.districtType === "DISTRICT_CITY_CENTER" && !cm.has(coordinateKey(q))) {
        const p = pt(q);
        a += icon("DISTRICT_CITY_CENTER", p.x, p.y, 19) + text5(
          p.x + 11,
          p.y - 9,
          `P${t.ownerPlayerId ?? "?"}`,
          11,
          players.get(t.ownerPlayerId)?.color ?? "#6b7680",
          700
        );
      }
    }
    for (const [coord, us] of um) {
      if (!scopeKeys.has(coord)) continue;
      const p = pt(us[0]);
      us.forEach((u, i) => {
        a += `<circle cx="${p.x + i * 5}" cy="${p.y + 6}" r="4" fill="${players.get(u.ownerPlayerId).color}" stroke="white" stroke-width="1"/>`;
      });
    }
    return a;
  }
  function line(y) {
    return `<path d="M1080 ${y}H1410" stroke="#c5d0d9"/>`;
  }
  const localOwners = [
    .../* @__PURE__ */ new Set([
      ...includedUnits.map((u) => u.ownerPlayerId),
      ...scope.flatMap((q) => {
        const id = tm.get(coordinateKey(q))?.ownerPlayerId;
        return id === void 0 ? [] : [id];
      })
    ])
  ];
  function playerLegend(start) {
    let a = "", row = 0;
    for (const id of localOwners) {
      const p = players.get(id), y = start + row++ * 36;
      const name = labels[p.civilizationType ?? ""] ?? p.name ?? "?";
      a += badge(id, 1091, y, 22) + text5(1130, y + 5, name, 16, p.color, 600);
      a += text5(
        1401,
        y + 5,
        p.relationship === "self" ? "\u5DF1\u65B9" : ["war", "at-war"].includes(p.relationship ?? "") ? "\u4EA4\u6218" : p.relationship === "met" ? "\u5DF2\u9047\u89C1" : "?",
        14,
        ["war", "at-war"].includes(p.relationship ?? "") ? "#b14a34" : "#667783",
        500,
        "end"
      );
    }
    return { svg: a, bottom: start + row * 36 };
  }
  function sidebar() {
    let a = text5(
      1080,
      139,
      overview ? "\u6587\u660E" : o.view === "yields" ? "\u4EA7\u51FA" : "\u8BBE\u65BD",
      21,
      "#203c52",
      700
    ), y = 177;
    if (o.view === "yields") {
      yy.forEach((k, i) => {
        const x = 1093 + i % 3 * 109, cy = 177 + Math.floor(i / 3) * 38;
        a += icon(k, x, cy, 22) + text5(x + 18, cy + 5, labels[k], 16);
      });
      y = 246;
    } else if (!overview) {
      const fs = [
        ...new Set(
          scope.flatMap((q) => {
            const t = tm.get(coordinateKey(q));
            return t?.visibleNow ? [t.improvementType, t.districtType].filter(Boolean) : [];
          })
        )
      ];
      fs.slice(0, 8).forEach((f, i) => {
        const x = 1093 + i % 2 * 163, cy = 177 + Math.floor(i / 2) * 38;
        a += icon(f, x, cy, 27) + text5(
          x + 20,
          cy + 5,
          labels[f] ?? f.replace(/.*?_/, "").slice(0, 7),
          16
        );
      });
      y = 177 + Math.ceil(Math.min(fs.length, 8) / 2) * 38 + 4;
      const rs = [
        ...new Set(
          scope.flatMap(
            (q) => tm.get(coordinateKey(q))?.resourceType ? [tm.get(coordinateKey(q))?.resourceType] : []
          )
        )
      ];
      if (rs.length) {
        a += line(y) + text5(1080, y + 24, "\u8D44\u6E90", 16, "#203c52", 600);
        y += 49;
        rs.forEach((r, i) => {
          const x = 1093 + i % 3 * 109, cy = y + Math.floor(i / 3) * 34;
          a += icon(r, x, cy, 24) + text5(x + 18, cy + 5, labels[r] ?? r.replace("RESOURCE_", ""), 15);
        });
        y += Math.ceil(rs.length / 3) * 34;
      }
    }
    a += line(y);
    const pl = playerLegend(y + 31);
    a += pl.svg;
    y = pl.bottom + 10;
    a += line(y);
    y += 34;
    if (overview) {
      a += text5(1080, y, "\u57CE\u5E02", 19, "#203c52", 700);
      y += 30;
      for (const c of includedCities.slice(
        0,
        Math.max(0, Math.floor((960 - y) / 27))
      )) {
        a += text5(
          1080,
          y,
          `${cm.get(coordinateKey(c))?.marker} ${c.name}  \u4EBA\u53E3 ${c.population}`,
          17
        );
        y += 27;
      }
      a += text5(1080, y + 16, `\u89C6\u91CE ${visible} \xB7 \u8FF7\u96FE ${fog}`, 16, "#526878");
      y += 49;
      a += text5(1080, y, `\u7F3A\u6D4B ${missing}`, 16, "#526878");
      y += 35;
    } else if (o.view === "operations") {
      const shown = Math.max(0, Math.min(9, Math.floor((990 - y) / 52)));
      a += text5(
        1080,
        y,
        `\u5355\u4F4D \xB7 ${Math.min(shown, includedUnits.length)}/${includedUnits.length}`,
        19,
        "#203c52",
        700
      );
      y += 32;
      for (const u of includedUnits.slice(0, shown)) {
        a += icon(u.type, 1093, y, 24) + text5(
          1112,
          y + 5,
          `${unitMarkers.get(u.id)} ${String(u.name ?? mapLabel(u.type)).slice(0, 13)} \xB7 P${u.ownerPlayerId}`,
          15,
          players.get(u.ownerPlayerId).color,
          600
        );
        y += 23;
        a += icon("damage", 1090, y, 18) + text5(1105, y + 5, u.damage ?? "?", 14) + icon("moves", 1163, y, 18) + text5(
          1178,
          y + 5,
          u.movesRemaining === void 0 ? "?" : `${u.movesRemaining}/${u.maxMoves ?? "?"}`,
          14
        );
        y += 29;
      }
    } else {
      const rs = [
        ...new Set(
          scope.flatMap(
            (q) => tm.get(coordinateKey(q))?.resourceType ? [tm.get(coordinateKey(q))?.resourceType] : []
          )
        )
      ];
      a += text5(1080, y, "\u8D44\u6E90", 19, "#203c52", 700);
      y += 32;
      rs.forEach((r, i) => {
        const x = 1093 + i % 2 * 163, cy = y + Math.floor(i / 2) * 38;
        a += icon(r, x, cy, 28) + text5(x + 22, cy + 5, labels[r] ?? r.replace("RESOURCE_", ""), 16);
      });
      y += Math.ceil(rs.length / 2) * 38 + 10;
    }
    if (o.view === "yields" && focus.name) {
      a += line(y) + text5(1080, y + 34, focus.name, 20, "#203c52", 700);
      y += 64;
      for (const str of [
        `\u4EBA\u53E3 ${focus.population} / \u4F4F\u623F ${focus.housing ?? "?"}`,
        `\u5B9C\u5C45\u5EA6 ${focus.amenities ?? "?"} / \u9700\u8981 ${focus.amenitiesNeeded ?? "?"}`,
        `${focus.currentProduction?.name ?? "\u751F\u4EA7\u672A\u77E5"} \xB7 ${focus.turnsUntilComplete ?? "?"} \u56DE\u5408`,
        `${focus.currentProductionProgress ?? "?"} / ${focus.currentProductionCost ?? "?"} \u751F\u4EA7\u8FDB\u5EA6`
      ]) {
        a += text5(1080, y, str, 16);
        y += 28;
      }
    }
    return a;
  }
  function visualLegend() {
    const head = 1080, row = 1111, gap = 29;
    const columns = [24, 282, 550, 826, 1140];
    let a = '<g id="visual-legend"><path d="M24 1052H1416" stroke="#bdcbd5"/>';
    for (const x of [262, 530, 806, 1120])
      a += `<path d="M${x} 1070V1253" stroke="#d7e0e6"/>`;
    ["\u5730\u5F62", "\u5730\u8C8C", "\u7EBF\u6761", "\u5F52\u5C5E\u4E0E\u7F16\u53F7", "\u72B6\u6001"].forEach((label2, i) => {
      a += text5(columns[i], head, label2, 17, "#203c52", 700);
    });
    const typeOf = (t) => t.isMountain ? "mountain" : t.isWater ? "water" : t.terrainType?.includes("SNOW") ? "snow" : t.terrainType?.includes("TUNDRA") ? "tundra" : t.terrainType?.includes("DESERT") ? "desert" : t.terrainType?.includes("PLAINS") ? "plains" : "grass";
    const terrainTypes = /* @__PURE__ */ new Map();
    for (const q of scope) {
      const t = tm.get(coordinateKey(q));
      if (t?.visibleNow && !terrainTypes.has(typeOf(t)))
        terrainTypes.set(typeOf(t), t);
    }
    const terrainNames = {
      mountain: "\u5C71\u8109",
      grass: "\u8349\u539F",
      plains: "\u5E73\u539F",
      desert: "\u6C99\u6F20",
      tundra: "\u51BB\u571F",
      snow: "\u96EA\u5730",
      water: "\u6C34\u57DF"
    };
    [...terrainTypes.entries()].forEach(([k, t], i) => {
      const x = columns[0] + i % 2 * 122, y = row + Math.floor(i / 2) * gap;
      a += `<polygon points="${hex({ x: x + 12, y: y - 4 }, 10)}" fill="${terrainColor(t)}" stroke="#a6b6c2"/>` + text5(x + 29, y + 1, terrainNames[k], 15);
    });
    const terrainRows = Math.ceil(terrainTypes.size / 2);
    a += text5(
      columns[0],
      row + terrainRows * gap + 7,
      "x,y  \u5730\u5757\u5750\u6807",
      14,
      "#526878"
    );
    a += text5(
      columns[0],
      row + terrainRows * gap + 34,
      "\u2191  y \u589E\u5927\u65B9\u5411",
      14,
      "#526878"
    );
    const names2 = {
      jungle: "\u96E8\u6797",
      hill: "\u4E18\u9675",
      mountain: "\u5C71\u8109",
      forest: "\u68EE\u6797",
      fresh: "\u6DE1\u6C34",
      flood: "\u6CDB\u6EE5\u5E73\u539F",
      volcano: "\u706B\u5C71",
      marsh: "\u6CBC\u6CFD",
      wonder: "\u81EA\u7136\u5947\u89C2"
    };
    const features = [...drawnGlyphs.entries()].filter(([k]) => k !== "road");
    features.forEach(([k, color], i) => {
      const x = columns[1] + i % 2 * 125, y = row + Math.floor(i / 2) * gap;
      a += glyph(k, x + 13, y - 4, 23, color) + text5(x + 30, y + 1, names2[k], 14);
    });
    let li = 0;
    const localColor = players.get(localId).color;
    const item = (label2, draw) => {
      const y = row + li++ * gap;
      return draw(columns[2] + 2, y - 5) + text5(columns[2] + 47, y + 1, label2, 14);
    };
    if (scope.some(
      (q) => tm.get(coordinateKey(q))?.visibleNow && tm.get(coordinateKey(q))?.riverEdges?.length
    ))
      a += item(
        "\u6CB3\u6D41 \xB7 \u683C\u8FB9",
        (x, y) => `<path d="M${x} ${y}H${x + 34}" stroke="#1687b2" stroke-width="3.8" stroke-linecap="round"/>`
      );
    if (scope.some(
      (q) => tm.get(coordinateKey(q))?.visibleNow && tm.get(coordinateKey(q))?.cliffEdges?.length
    ))
      a += item(
        "\u60AC\u5D16 \xB7 \u683C\u8FB9",
        (x, y) => `<path d="M${x} ${y}H${x + 34}" stroke="#5d626b" stroke-width="4.5" stroke-dasharray="2 3"/>`
      );
    if (drawnGlyphs.has("road"))
      a += item(
        "\u9053\u8DEF \xB7 \u683C\u5185",
        (x, y) => glyph("road", x + 17, y, 29, drawnGlyphs.get("road"))
      );
    a += item(
      "\u56FD\u754C \xB7 \u6587\u660E\u8272",
      (x, y) => `<path d="M${x} ${y}H${x + 34}" stroke="${localColor}" stroke-width="3"/>`
    );
    a += item(
      "\u5386\u53F2 / \u90BB\u683C\u5F52\u5C5E\u672A\u77E5",
      (x, y) => `<path d="M${x} ${y}H${x + 34}" stroke="${localColor}" stroke-width="3" stroke-dasharray="4 3"/>`
    );
    a += item(
      "\u516D\u8FB9\u683C\u8FB9\u7EBF",
      (x, y) => `<path d="M${x} ${y}H${x + 34}" stroke="#b3c0c8" stroke-width="1.25"/>`
    );
    const markX = columns[3];
    if (overview) {
      a += `<circle cx="${markX + 13}" cy="${row - 4}" r="4" fill="${localColor}" stroke="white"/>` + text5(markX + 35, row + 1, "\u5355\u4F4D \xB7 \u6587\u660E\u8272", 14);
      a += icon("DISTRICT_CITY_CENTER", markX + 13, row + gap - 4, 22) + text5(markX + 35, row + gap + 1, "\u57CE\u5E02", 14);
    } else {
      a += `<polygon points="${hex({ x: markX + 16, y: row - 4 }, 16)}" fill="#e0edd6" stroke="#b3c0c8"/>` + badge(localId, markX + 16, row - 8, 13, false) + text5(markX + 45, row + 1, "\u683C\u9876\u5FBD\u8BB0 \xB7 \u5730\u5757\u5F52\u5C5E", 14);
      a += `<rect x="${markX + 1}" y="${row + gap - 17}" width="29" height="27" rx="3" fill="#fff" stroke="${localColor}" stroke-width="2"/>` + icon("UNIT_ARCHER", markX + 15, row + gap - 4, 22) + badge(localId, markX + 28, row + gap + 7, 12, false) + text5(markX + 45, row + gap + 1, "\u5355\u4F4D\u89D2\u6807 \xB7 \u5355\u4F4D\u5F52\u5C5E", 14);
    }
    a += text5(markX, row + gap * 2 + 1, "C# \u57CE\u5E02    P# \u73A9\u5BB6", 14);
    if (!overview)
      a += text5(markX, row + gap * 3 + 1, "U# \u5DF1\u65B9\u5355\u4F4D   V# \u5916\u65B9\u5355\u4F4D", 14);
    const statusX = columns[4];
    [
      [
        "\u89C6\u91CE",
        terrainColor({ visibleNow: true, terrainType: "TERRAIN_GRASS" })
      ],
      ["\u8FF7\u96FE", "url(#fog)"],
      ["\u672A\u63A2\u7D22", "#ccd6df"],
      ["\u7F3A\u6D4B", "url(#missing)"]
    ].forEach(([label2, fill], i) => {
      const y = row + i * gap;
      a += `<polygon points="${hex({ x: statusX + 13, y: y - 4 }, 11)}" fill="${i === 1 ? "#e3e6e8" : fill}" stroke="#a6b6c2"/>`;
      if (i === 1)
        a += `<polygon points="${hex({ x: statusX + 13, y: y - 4 }, 11)}" fill="${fill}"/>`;
      a += text5(statusX + 36, y + 1, label2, 14);
    });
    a += text5(statusX + 8, row + gap * 4 + 1, "?", 18, "#667886", 700) + text5(statusX + 36, row + gap * 4 + 1, "\u672A\u77E5\u6570\u503C / \u8EAB\u4EFD", 14);
    if (o.view === "operations") {
      a += icon("damage", statusX + 13, row + gap * 5 - 4, 18) + text5(statusX + 36, row + gap * 5 + 1, "\u5DF2\u53D7\u4F24\u5BB3", 14);
      a += icon("moves", statusX + 137, row + gap * 5 - 4, 18) + text5(statusX + 154, row + gap * 5 + 1, "\u5269\u4F59/\u6700\u5927", 14);
    }
    a += text5(
      24,
      1284,
      `\u89C6\u91CE ${visible} \xB7 \u8FF7\u96FE ${fog} \xB7 \u672A\u63A2\u7D22 ${cells.filter((c) => c.visibility === "unexplored").length} \xB7 \u7F3A\u6D4B ${missing}    T# \u4E0A\u6B21\u89C2\u6D4B\u56DE\u5408    \u2205 \u5DF2\u786E\u8BA4\u7A7A    0 \u5DF2\u786E\u8BA4\u96F6`,
      14,
      "#667886"
    );
    return a + "</g>";
  }
  const label = (o.title ?? (overview ? "\u4E16\u754C" : `${focus.name ?? "\u533A\u57DF"} \xB7 ${o.view === "yields" ? "\u4EA7\u51FA" : "\u8BBE\u65BD\u4E0E\u5355\u4F4D"}`)) + (options2.pageCount && options2.pageCount > 1 ? ` \xB7 ${options2.page}/${options2.pageCount}` : "");
  const stamp = s.exportedAt.replace("T", " ").slice(0, 16);
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="1310" viewBox="0 0 1440 1310"><title>${esc(label)}</title><defs><style>text{font-family:'Noto Sans CJK SC',sans-serif;font-variant-numeric:tabular-nums}</style><pattern id="fog" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V10" stroke="#96a3af" stroke-width="1.5" opacity=".45"/></pattern><pattern id="missing" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r=".65" fill="#bcc5cc"/></pattern></defs><rect width="1440" height="1310" fill="#f8fafb"/>`;
  svg += text5(24, 37, label, 28, "#163548", 700) + text5(24, 69, `\u7B2C ${s.session.gameTurn} \u56DE\u5408`, 17, "#526879");
  svg += text5(1411, 37, stamp, 15, "#667886", 500, "end");
  if (!overview)
    svg += text5(
      1411,
      69,
      `${focus.x ?? ""},${focus.y ?? ""} \xB7 \u534A\u5F84 ${radius}`,
      15,
      "#667886",
      500,
      "end"
    );
  svg += '<path d="M24 110H1416 M1050 125V1030" stroke="#bfcbd5"/>';
  svg += scope.map(tileBase).join("");
  svg += overview ? overviewObjects() : scope.map(localTile).join("");
  svg += borders() + riverEdges() + sidebar();
  svg += visualLegend();
  svg += "</svg>";
  return { svg, missingIcons: [...missingIcons] };
}

// tools/render-map/src/rasterize.ts
import { readFile as readFile3 } from "node:fs/promises";
import { fileURLToPath as fileURLToPath2 } from "node:url";

// node_modules/@resvg/resvg-wasm/index.mjs
var wasm;
var heap = new Array(128).fill(void 0);
heap.push(void 0, null, true, false);
var heap_next = heap.length;
function addHeapObject(obj) {
  if (heap_next === heap.length)
    heap.push(heap.length + 1);
  const idx = heap_next;
  heap_next = heap[idx];
  heap[idx] = obj;
  return idx;
}
function getObject(idx) {
  return heap[idx];
}
function dropObject(idx) {
  if (idx < 132)
    return;
  heap[idx] = heap_next;
  heap_next = idx;
}
function takeObject(idx) {
  const ret = getObject(idx);
  dropObject(idx);
  return ret;
}
var WASM_VECTOR_LEN = 0;
var cachedUint8Memory0 = null;
function getUint8Memory0() {
  if (cachedUint8Memory0 === null || cachedUint8Memory0.byteLength === 0) {
    cachedUint8Memory0 = new Uint8Array(wasm.memory.buffer);
  }
  return cachedUint8Memory0;
}
var cachedTextEncoder = typeof TextEncoder !== "undefined" ? new TextEncoder("utf-8") : { encode: () => {
  throw Error("TextEncoder not available");
} };
var encodeString = typeof cachedTextEncoder.encodeInto === "function" ? function(arg, view) {
  return cachedTextEncoder.encodeInto(arg, view);
} : function(arg, view) {
  const buf = cachedTextEncoder.encode(arg);
  view.set(buf);
  return {
    read: arg.length,
    written: buf.length
  };
};
function passStringToWasm0(arg, malloc, realloc) {
  if (realloc === void 0) {
    const buf = cachedTextEncoder.encode(arg);
    const ptr2 = malloc(buf.length, 1) >>> 0;
    getUint8Memory0().subarray(ptr2, ptr2 + buf.length).set(buf);
    WASM_VECTOR_LEN = buf.length;
    return ptr2;
  }
  let len = arg.length;
  let ptr = malloc(len, 1) >>> 0;
  const mem = getUint8Memory0();
  let offset = 0;
  for (; offset < len; offset++) {
    const code = arg.charCodeAt(offset);
    if (code > 127)
      break;
    mem[ptr + offset] = code;
  }
  if (offset !== len) {
    if (offset !== 0) {
      arg = arg.slice(offset);
    }
    ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
    const view = getUint8Memory0().subarray(ptr + offset, ptr + len);
    const ret = encodeString(arg, view);
    offset += ret.written;
    ptr = realloc(ptr, len, offset, 1) >>> 0;
  }
  WASM_VECTOR_LEN = offset;
  return ptr;
}
function isLikeNone(x) {
  return x === void 0 || x === null;
}
var cachedInt32Memory0 = null;
function getInt32Memory0() {
  if (cachedInt32Memory0 === null || cachedInt32Memory0.byteLength === 0) {
    cachedInt32Memory0 = new Int32Array(wasm.memory.buffer);
  }
  return cachedInt32Memory0;
}
var cachedTextDecoder = typeof TextDecoder !== "undefined" ? new TextDecoder("utf-8", { ignoreBOM: true, fatal: true }) : { decode: () => {
  throw Error("TextDecoder not available");
} };
if (typeof TextDecoder !== "undefined") {
  cachedTextDecoder.decode();
}
function getStringFromWasm0(ptr, len) {
  ptr = ptr >>> 0;
  return cachedTextDecoder.decode(getUint8Memory0().subarray(ptr, ptr + len));
}
function _assertClass(instance, klass) {
  if (!(instance instanceof klass)) {
    throw new Error(`expected instance of ${klass.name}`);
  }
  return instance.ptr;
}
function handleError(f, args) {
  try {
    return f.apply(this, args);
  } catch (e) {
    wasm.__wbindgen_exn_store(addHeapObject(e));
  }
}
var BBoxFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((ptr) => wasm.__wbg_bbox_free(ptr >>> 0));
var BBox = class _BBox {
  static __wrap(ptr) {
    ptr = ptr >>> 0;
    const obj = Object.create(_BBox.prototype);
    obj.__wbg_ptr = ptr;
    BBoxFinalization.register(obj, obj.__wbg_ptr, obj);
    return obj;
  }
  __destroy_into_raw() {
    const ptr = this.__wbg_ptr;
    this.__wbg_ptr = 0;
    BBoxFinalization.unregister(this);
    return ptr;
  }
  free() {
    const ptr = this.__destroy_into_raw();
    wasm.__wbg_bbox_free(ptr);
  }
  /**
  * @returns {number}
  */
  get x() {
    const ret = wasm.__wbg_get_bbox_x(this.__wbg_ptr);
    return ret;
  }
  /**
  * @param {number} arg0
  */
  set x(arg0) {
    wasm.__wbg_set_bbox_x(this.__wbg_ptr, arg0);
  }
  /**
  * @returns {number}
  */
  get y() {
    const ret = wasm.__wbg_get_bbox_y(this.__wbg_ptr);
    return ret;
  }
  /**
  * @param {number} arg0
  */
  set y(arg0) {
    wasm.__wbg_set_bbox_y(this.__wbg_ptr, arg0);
  }
  /**
  * @returns {number}
  */
  get width() {
    const ret = wasm.__wbg_get_bbox_width(this.__wbg_ptr);
    return ret;
  }
  /**
  * @param {number} arg0
  */
  set width(arg0) {
    wasm.__wbg_set_bbox_width(this.__wbg_ptr, arg0);
  }
  /**
  * @returns {number}
  */
  get height() {
    const ret = wasm.__wbg_get_bbox_height(this.__wbg_ptr);
    return ret;
  }
  /**
  * @param {number} arg0
  */
  set height(arg0) {
    wasm.__wbg_set_bbox_height(this.__wbg_ptr, arg0);
  }
};
var RenderedImageFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((ptr) => wasm.__wbg_renderedimage_free(ptr >>> 0));
var RenderedImage = class _RenderedImage {
  static __wrap(ptr) {
    ptr = ptr >>> 0;
    const obj = Object.create(_RenderedImage.prototype);
    obj.__wbg_ptr = ptr;
    RenderedImageFinalization.register(obj, obj.__wbg_ptr, obj);
    return obj;
  }
  __destroy_into_raw() {
    const ptr = this.__wbg_ptr;
    this.__wbg_ptr = 0;
    RenderedImageFinalization.unregister(this);
    return ptr;
  }
  free() {
    const ptr = this.__destroy_into_raw();
    wasm.__wbg_renderedimage_free(ptr);
  }
  /**
  * Get the PNG width
  * @returns {number}
  */
  get width() {
    const ret = wasm.renderedimage_width(this.__wbg_ptr);
    return ret >>> 0;
  }
  /**
  * Get the PNG height
  * @returns {number}
  */
  get height() {
    const ret = wasm.renderedimage_height(this.__wbg_ptr);
    return ret >>> 0;
  }
  /**
  * Write the image data to Uint8Array
  * @returns {Uint8Array}
  */
  asPng() {
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      wasm.renderedimage_asPng(retptr, this.__wbg_ptr);
      var r0 = getInt32Memory0()[retptr / 4 + 0];
      var r1 = getInt32Memory0()[retptr / 4 + 1];
      var r2 = getInt32Memory0()[retptr / 4 + 2];
      if (r2) {
        throw takeObject(r1);
      }
      return takeObject(r0);
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
  /**
  * Get the RGBA pixels of the image
  * @returns {Uint8Array}
  */
  get pixels() {
    const ret = wasm.renderedimage_pixels(this.__wbg_ptr);
    return takeObject(ret);
  }
};
var ResvgFinalization = typeof FinalizationRegistry === "undefined" ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((ptr) => wasm.__wbg_resvg_free(ptr >>> 0));
var Resvg = class {
  __destroy_into_raw() {
    const ptr = this.__wbg_ptr;
    this.__wbg_ptr = 0;
    ResvgFinalization.unregister(this);
    return ptr;
  }
  free() {
    const ptr = this.__destroy_into_raw();
    wasm.__wbg_resvg_free(ptr);
  }
  /**
  * @param {Uint8Array | string} svg
  * @param {string | undefined} [options]
  * @param {Array<any> | undefined} [custom_font_buffers]
  */
  constructor(svg, options2, custom_font_buffers) {
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      var ptr0 = isLikeNone(options2) ? 0 : passStringToWasm0(options2, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
      var len0 = WASM_VECTOR_LEN;
      wasm.resvg_new(retptr, addHeapObject(svg), ptr0, len0, isLikeNone(custom_font_buffers) ? 0 : addHeapObject(custom_font_buffers));
      var r0 = getInt32Memory0()[retptr / 4 + 0];
      var r1 = getInt32Memory0()[retptr / 4 + 1];
      var r2 = getInt32Memory0()[retptr / 4 + 2];
      if (r2) {
        throw takeObject(r1);
      }
      this.__wbg_ptr = r0 >>> 0;
      return this;
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
  /**
  * Get the SVG width
  * @returns {number}
  */
  get width() {
    const ret = wasm.resvg_width(this.__wbg_ptr);
    return ret;
  }
  /**
  * Get the SVG height
  * @returns {number}
  */
  get height() {
    const ret = wasm.resvg_height(this.__wbg_ptr);
    return ret;
  }
  /**
  * Renders an SVG in Wasm
  * @returns {RenderedImage}
  */
  render() {
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      wasm.resvg_render(retptr, this.__wbg_ptr);
      var r0 = getInt32Memory0()[retptr / 4 + 0];
      var r1 = getInt32Memory0()[retptr / 4 + 1];
      var r2 = getInt32Memory0()[retptr / 4 + 2];
      if (r2) {
        throw takeObject(r1);
      }
      return RenderedImage.__wrap(r0);
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
  /**
  * Output usvg-simplified SVG string
  * @returns {string}
  */
  toString() {
    let deferred1_0;
    let deferred1_1;
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      wasm.resvg_toString(retptr, this.__wbg_ptr);
      var r0 = getInt32Memory0()[retptr / 4 + 0];
      var r1 = getInt32Memory0()[retptr / 4 + 1];
      deferred1_0 = r0;
      deferred1_1 = r1;
      return getStringFromWasm0(r0, r1);
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
      wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
  }
  /**
  * Calculate a maximum bounding box of all visible elements in this SVG.
  *
  * Note: path bounding box are approx values.
  * @returns {BBox | undefined}
  */
  innerBBox() {
    const ret = wasm.resvg_innerBBox(this.__wbg_ptr);
    return ret === 0 ? void 0 : BBox.__wrap(ret);
  }
  /**
  * Calculate a maximum bounding box of all visible elements in this SVG.
  * This will first apply transform.
  * Similar to `SVGGraphicsElement.getBBox()` DOM API.
  * @returns {BBox | undefined}
  */
  getBBox() {
    const ret = wasm.resvg_getBBox(this.__wbg_ptr);
    return ret === 0 ? void 0 : BBox.__wrap(ret);
  }
  /**
  * Use a given `BBox` to crop the svg. Currently this method simply changes
  * the viewbox/size of the svg and do not move the elements for simplicity
  * @param {BBox} bbox
  */
  cropByBBox(bbox) {
    _assertClass(bbox, BBox);
    wasm.resvg_cropByBBox(this.__wbg_ptr, bbox.__wbg_ptr);
  }
  /**
  * @returns {Array<any>}
  */
  imagesToResolve() {
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      wasm.resvg_imagesToResolve(retptr, this.__wbg_ptr);
      var r0 = getInt32Memory0()[retptr / 4 + 0];
      var r1 = getInt32Memory0()[retptr / 4 + 1];
      var r2 = getInt32Memory0()[retptr / 4 + 2];
      if (r2) {
        throw takeObject(r1);
      }
      return takeObject(r0);
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
  /**
  * @param {string} href
  * @param {Uint8Array} buffer
  */
  resolveImage(href, buffer) {
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      const ptr0 = passStringToWasm0(href, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
      const len0 = WASM_VECTOR_LEN;
      wasm.resvg_resolveImage(retptr, this.__wbg_ptr, ptr0, len0, addHeapObject(buffer));
      var r0 = getInt32Memory0()[retptr / 4 + 0];
      var r1 = getInt32Memory0()[retptr / 4 + 1];
      if (r1) {
        throw takeObject(r0);
      }
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
};
async function __wbg_load(module, imports) {
  if (typeof Response === "function" && module instanceof Response) {
    if (typeof WebAssembly.instantiateStreaming === "function") {
      try {
        return await WebAssembly.instantiateStreaming(module, imports);
      } catch (e) {
        if (module.headers.get("Content-Type") != "application/wasm") {
          console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);
        } else {
          throw e;
        }
      }
    }
    const bytes = await module.arrayBuffer();
    return await WebAssembly.instantiate(bytes, imports);
  } else {
    const instance = await WebAssembly.instantiate(module, imports);
    if (instance instanceof WebAssembly.Instance) {
      return { instance, module };
    } else {
      return instance;
    }
  }
}
function __wbg_get_imports() {
  const imports = {};
  imports.wbg = {};
  imports.wbg.__wbg_new_28c511d9baebfa89 = function(arg0, arg1) {
    const ret = new Error(getStringFromWasm0(arg0, arg1));
    return addHeapObject(ret);
  };
  imports.wbg.__wbindgen_memory = function() {
    const ret = wasm.memory;
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_buffer_12d079cc21e14bdb = function(arg0) {
    const ret = getObject(arg0).buffer;
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_newwithbyteoffsetandlength_aa4a17c33a06e5cb = function(arg0, arg1, arg2) {
    const ret = new Uint8Array(getObject(arg0), arg1 >>> 0, arg2 >>> 0);
    return addHeapObject(ret);
  };
  imports.wbg.__wbindgen_object_drop_ref = function(arg0) {
    takeObject(arg0);
  };
  imports.wbg.__wbg_new_63b92bc8671ed464 = function(arg0) {
    const ret = new Uint8Array(getObject(arg0));
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_values_839f3396d5aac002 = function(arg0) {
    const ret = getObject(arg0).values();
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_next_196c84450b364254 = function() {
    return handleError(function(arg0) {
      const ret = getObject(arg0).next();
      return addHeapObject(ret);
    }, arguments);
  };
  imports.wbg.__wbg_done_298b57d23c0fc80c = function(arg0) {
    const ret = getObject(arg0).done;
    return ret;
  };
  imports.wbg.__wbg_value_d93c65011f51a456 = function(arg0) {
    const ret = getObject(arg0).value;
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_instanceof_Uint8Array_2b3bbecd033d19f6 = function(arg0) {
    let result;
    try {
      result = getObject(arg0) instanceof Uint8Array;
    } catch (_) {
      result = false;
    }
    const ret = result;
    return ret;
  };
  imports.wbg.__wbindgen_string_get = function(arg0, arg1) {
    const obj = getObject(arg1);
    const ret = typeof obj === "string" ? obj : void 0;
    var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
    var len1 = WASM_VECTOR_LEN;
    getInt32Memory0()[arg0 / 4 + 1] = len1;
    getInt32Memory0()[arg0 / 4 + 0] = ptr1;
  };
  imports.wbg.__wbg_new_16b304a2cfa7ff4a = function() {
    const ret = new Array();
    return addHeapObject(ret);
  };
  imports.wbg.__wbindgen_string_new = function(arg0, arg1) {
    const ret = getStringFromWasm0(arg0, arg1);
    return addHeapObject(ret);
  };
  imports.wbg.__wbg_push_a5b05aedc7234f9f = function(arg0, arg1) {
    const ret = getObject(arg0).push(getObject(arg1));
    return ret;
  };
  imports.wbg.__wbg_length_c20a40f15020d68a = function(arg0) {
    const ret = getObject(arg0).length;
    return ret;
  };
  imports.wbg.__wbg_set_a47bac70306a19a7 = function(arg0, arg1, arg2) {
    getObject(arg0).set(getObject(arg1), arg2 >>> 0);
  };
  imports.wbg.__wbindgen_throw = function(arg0, arg1) {
    throw new Error(getStringFromWasm0(arg0, arg1));
  };
  return imports;
}
function __wbg_init_memory(imports, maybe_memory) {
}
function __wbg_finalize_init(instance, module) {
  wasm = instance.exports;
  __wbg_init.__wbindgen_wasm_module = module;
  cachedInt32Memory0 = null;
  cachedUint8Memory0 = null;
  return wasm;
}
async function __wbg_init(input) {
  if (wasm !== void 0)
    return wasm;
  if (typeof input === "undefined") {
    input = new URL("index_bg.wasm", void 0);
  }
  const imports = __wbg_get_imports();
  if (typeof input === "string" || typeof Request === "function" && input instanceof Request || typeof URL === "function" && input instanceof URL) {
    input = fetch(input);
  }
  __wbg_init_memory(imports);
  const { instance, module } = await __wbg_load(await input, imports);
  return __wbg_finalize_init(instance, module);
}
var dist_default = __wbg_init;
var initialized = false;
var initWasm = async (module_or_path) => {
  if (initialized) {
    throw new Error("Already initialized. The `initWasm()` function can be used only once.");
  }
  await dist_default(await module_or_path);
  initialized = true;
};
var Resvg2 = class extends Resvg {
  /**
   * @param {Uint8Array | string} svg
   * @param {ResvgRenderOptions | undefined} options
   */
  constructor(svg, options2) {
    if (!initialized)
      throw new Error("Wasm has not been initialized. Call `initWasm()` function.");
    const font = options2?.font;
    if (!!font && isCustomFontsOptions(font)) {
      const serializableOptions = {
        ...options2,
        font: {
          ...font,
          fontBuffers: void 0
        }
      };
      super(svg, JSON.stringify(serializableOptions), font.fontBuffers);
    } else {
      super(svg, JSON.stringify(options2));
    }
  }
};
function isCustomFontsOptions(value) {
  return Object.prototype.hasOwnProperty.call(value, "fontBuffers");
}

// tools/render-map/src/rasterize.ts
var ready;
async function rendererAsset(name) {
  const candidates = [
    new URL(`../assets/render/${name}`, import.meta.url),
    new URL(`../../../skill/assets/render/${name}`, import.meta.url),
    new URL(`../../../../skill/assets/render/${name}`, import.meta.url)
  ];
  for (const candidate of candidates) {
    try {
      return await readFile3(fileURLToPath2(candidate));
    } catch {
    }
  }
  throw new Error(
    `Missing bundled renderer asset: ${name}. Reinstall the complete Skill directory.`
  );
}
async function initialize() {
  const [wasm2, font] = await Promise.all([
    rendererAsset("resvg.wasm"),
    rendererAsset("NotoSansCJKsc-Regular.otf")
  ]);
  await initWasm(wasm2);
  return font;
}
async function rasterizeSvg(svg) {
  ready ??= initialize();
  const font = await ready;
  const renderer = new Resvg2(svg, {
    font: {
      fontBuffers: [font],
      defaultFontFamily: "Noto Sans CJK SC",
      sansSerifFamily: "Noto Sans CJK SC"
    },
    fitTo: { mode: "original" }
  });
  try {
    const result = renderer.render();
    try {
      return {
        png: Buffer.from(result.asPng()),
        width: result.width,
        height: result.height
      };
    } finally {
      result.free();
    }
  } finally {
    renderer.free();
  }
}

// tools/copilot/src/map-view.ts
var MAX_MAP_RADIUS = 20;
var DEFAULT_MAP_RADIUS = { region: 8, local: 5 };
function parseMapSpec(spec) {
  const parts = spec.split(":").map((part) => part.trim()).filter((part) => part.length > 0);
  const level = parts[0];
  if (level !== "world" && level !== "region" && level !== "local")
    return { error: `\u672A\u77E5\u5730\u56FE\u5C42\u7EA7 ${spec}` };
  if (level === "world") {
    if (parts.length === 1) return { level };
    const marked = parts[1] === "mark";
    const kind2 = marked ? parts[2] : parts[1];
    if (!isFocusKind(kind2)) return { error: `world \u6807\u8BB0\u65E0\u6CD5\u89E3\u6790\uFF1A${spec}` };
    return {
      level,
      mark: { kind: kind2, value: parts.slice(marked ? 3 : 2).join(":") }
    };
  }
  if (parts.length === 1) return { level };
  const kind = parts[1];
  if (!isFocusKind(kind)) return { error: `\u5730\u56FE\u7126\u70B9\u65E0\u6CD5\u89E3\u6790\uFF1A${spec}` };
  let rest = parts.slice(2);
  let radius;
  const last = rest[rest.length - 1];
  if (last && /^\d+$/.test(last) && !(kind === "coord" && rest.length === 1 && last.includes(",") === false && rest.length < 2)) {
    const radiusToken = kind !== "coord" || rest.length >= 2;
    if (radiusToken && (kind !== "coord" || !last.includes(","))) {
      radius = Number(last);
      rest = rest.slice(0, -1);
    }
  }
  return { level, focus: { kind, value: rest.join(":") }, radius };
}
async function buildMapViews(snapshot, specs, outputDir, iconOptions = {}) {
  const views = [], gaps = [];
  await mkdir2(outputDir, { recursive: true });
  if (!moduleCurrent(snapshot, "visibleMap"))
    return { views, gaps: ["visibleMap \u5C1A\u65E0\u672C\u56DE\u5408\u6570\u636E\u3002"] };
  const players = mapPlayers(snapshot);
  const iconFields = /* @__PURE__ */ new Set([
    "YIELD_FOOD",
    "YIELD_PRODUCTION",
    "YIELD_GOLD",
    "YIELD_SCIENCE",
    "YIELD_CULTURE",
    "YIELD_FAITH",
    "DISTRICT_CITY_CENTER",
    "UNIT_ARCHER",
    "damage",
    "moves"
  ]);
  const allCells = mapCells(snapshot);
  for (const c of allCells)
    for (const field of ["resourceType", "districtType", "improvementType"])
      if (c.facts?.[field]) iconFields.add(c.facts[field]);
  for (const p of players.values())
    if (p.civilizationType) iconFields.add(p.civilizationType);
  const units = moduleCurrent(snapshot, "units") ? records(snapshot.units) : [];
  const ownCities = moduleCurrent(snapshot, "cities") ? records(snapshot.cities) : [];
  const cities = [
    ...ownCities,
    ...records(snapshot.visibleMap?.worldIndex?.cities).filter(
      (c) => !ownCities.some((o) => coordinateKey(o) === coordinateKey(c))
    )
  ];
  for (const u of units) iconFields.add(u.type);
  for (const r of records(snapshot.visibleMap?.worldIndex?.resources))
    if (r.resourceType) iconFields.add(r.resourceType);
  const icons = await resolveMapIcons([...iconFields], iconOptions);
  const missingIcons = /* @__PURE__ */ new Set();
  const identity = {
    exportId: snapshot.source.exportId,
    sessionId: snapshot.session.sessionId,
    gameTurn: snapshot.session.gameTurn,
    localPlayerId: snapshot.localPlayer.localPlayerId
  };
  let own = 0, foreign = 0;
  const markedUnits = units.map((u) => ({
    ...u,
    marker: u.ownerPlayerId === identity.localPlayerId ? `U${++own}` : `V${++foreign}`
  }));
  const markedCities = cities.map((c, i) => ({
    ...c,
    marker: `C${i + 1}`
  }));
  if (snapshot.visibleMap.truncated)
    gaps.push(
      `\u5730\u56FE\u6E90\u6570\u636E\u622A\u65AD\uFF1A${snapshot.visibleMap.tiles.length} \u4E2A\u5730\u5757\uFF0C\u914D\u7F6E\u4E0A\u9650 ${snapshot.visibleMap.tileLimit ?? "?"}\u3002`
    );
  if (snapshot.visibleMap.worldIndex?.truncated)
    gaps.push("\u4E16\u754C\u7D22\u5F15\u5DF2\u622A\u65AD\uFF0C\u7D22\u5F15\u4E4B\u5916\u4FDD\u6301\u672A\u77E5\u3002");
  for (const [index, spec] of specs.entries()) {
    const parsed = parseMapSpec(spec);
    if ("error" in parsed) {
      gaps.push(parsed.error);
      continue;
    }
    const resolved = parsed.level === "world" ? parsed.mark ? resolveFocus(snapshot, parsed.mark) : void 0 : resolveFocus(
      snapshot,
      parsed.focus ?? { kind: "selection", value: "" }
    );
    if (resolved && "error" in resolved) {
      gaps.push(resolved.error);
      continue;
    }
    const focus = resolved;
    const limit = parsed.level === "world" ? void 0 : clampRadius(parsed.radius, parsed.level);
    if (limit?.note) gaps.push(limit.note);
    const radius = limit?.radius;
    const cells = parsed.level === "world" ? allCells : mapCells(snapshot, focus, radius);
    const pages = parsed.level === "world" ? [cells] : paginateCells(cells);
    for (const [pageIndex, pageCells] of pages.entries()) {
      const keys = new Set(pageCells.map(coordinateKey));
      const pageUnits = markedUnits.filter((u) => keys.has(coordinateKey(u))), pageCities = markedCities.filter((c) => keys.has(coordinateKey(c)));
      const layers = parsed.level === "world" ? ["overview"] : ["yields", "operations"];
      for (const layer of layers) {
        let stem = path4.join(
          outputDir,
          `${parsed.level}-${index + 1}-${layer}-${pageIndex + 1}`
        );
        const focusedEntity = focus?.kind === "city" ? ownCities.find((c) => c.id === focus.id) : void 0;
        const { svg, missingIcons: missing } = renderAtlasSvg(snapshot, {
          layer,
          cells: pageCells,
          focus: { ...focusedEntity, ...focus },
          radius,
          icons,
          page: pageIndex + 1,
          pageCount: pages.length
        });
        missing.forEach((f) => missingIcons.add(f));
        const rendered = await rasterizeSvg(svg);
        const sha256 = createHash2("sha256").update(rendered.png).digest("hex");
        stem += `-${sha256.slice(0, 12)}`;
        const image = {
          path: `${stem}.png`,
          svgPath: `${stem}.svg`,
          tiles: pageCells.filter((c) => c.facts || c.visibility === "fog").length,
          missingTiles: pageCells.filter((c) => c.visibility === "missing").length,
          width: rendered.width,
          height: rendered.height,
          sha256
        };
        const dataPath = `${stem}.json`;
        const places = {
          cities: pageCities.map((c) => ({
            marker: c.marker,
            id: c.id,
            name: c.name,
            x: c.x,
            y: c.y,
            ownerPlayerId: c.ownerPlayerId
          })),
          units: pageUnits.map((u) => ({
            marker: u.marker,
            id: u.id,
            name: u.name,
            x: u.x,
            y: u.y,
            ownerPlayerId: u.ownerPlayerId
          }))
        };
        if (parsed.level !== "world")
          places.tiles = pageCells.map((c) => ({
            x: c.x,
            y: c.y,
            visibility: c.visibility,
            observedTurn: c.observedTurn
          }));
        const data = {
          identity,
          level: parsed.level,
          layer,
          page: pageIndex + 1,
          pageCount: pages.length,
          focus,
          radius,
          image,
          players: [...players.values()],
          cells: pageCells,
          units: pageUnits,
          cities: pageCities,
          worldResources: records(
            snapshot.visibleMap?.worldIndex?.resources
          ).filter((r) => keys.has(coordinateKey(r))),
          icons: [...icons.values()].map(({ uri, ...metadata }) => metadata),
          missingIcons: missing,
          coverage: {
            truncated: snapshot.visibleMap.truncated,
            exportedTiles: snapshot.visibleMap.tiles.length,
            revealedTiles: snapshot.visibleMap.revealedTileCount
          },
          legend: {
            coordinates: "odd-r; +y north; river W=east, NW=southeast, NE=southwest",
            ownership: "tile badge=tile owner; unit badge=unit owner; P#=player; C#=city; U#=own unit; V#=visible foreign unit",
            values: "0=observed zero; \u2205=observed empty; ?=unknown",
            history: "hatched terrain and T#=last observed turn; historical facts may have changed",
            borders: "solid=observed border; dashed=adjacent ownership unknown or historical"
          }
        };
        await writeFile3(image.svgPath, svg, "utf8");
        await writeFile3(image.path, rendered.png);
        await writeFile3(dataPath, JSON.stringify(data, null, 2), "utf8");
        views.push({
          level: parsed.level,
          layer,
          radius,
          focus,
          page: pageIndex + 1,
          pageCount: pages.length,
          identity,
          image,
          dataPath,
          places
        });
      }
    }
  }
  if (missingIcons.size)
    gaps.push(
      `\u90E8\u5206\u56FE\u6807\u4F7F\u7528\u540D\u79F0\u7F29\u5199\uFF1A${[...missingIcons].join(", ")}\u3002\u5B8C\u6574\u7C7B\u578B\u548C\u6765\u6E90\u89C1\u5730\u56FE dataPath\u3002`
    );
  return { views, gaps };
}
function clampRadius(radius, level) {
  const requested = radius ?? DEFAULT_MAP_RADIUS[level];
  if (!Number.isInteger(requested) || requested < 1)
    return {
      radius: DEFAULT_MAP_RADIUS[level],
      note: `\u534A\u5F84 ${String(radius)} \u65E0\u6548\uFF0C\u5DF2\u6539\u7528 ${DEFAULT_MAP_RADIUS[level]}\u3002`
    };
  if (requested > MAX_MAP_RADIUS)
    return {
      radius: MAX_MAP_RADIUS,
      note: `\u534A\u5F84 ${requested} \u8D85\u8FC7\u5355\u6B21\u4E0A\u9650\uFF0C\u5DF2\u6539\u4E3A ${MAX_MAP_RADIUS}\u3002`
    };
  return { radius: requested };
}
function resolveFocus(snapshot, focus) {
  if (focus.kind === "coord") {
    const match = focus.value.match(/^(-?\d+)\s*,\s*(-?\d+)$/);
    if (!match) return { error: `\u5750\u6807\u65E0\u6CD5\u89E3\u6790\uFF1A${focus.value}` };
    return { kind: "coord", x: Number(match[1]), y: Number(match[2]) };
  }
  if (focus.kind === "selection") {
    const selectedUnit = snapshot.selection?.unit?.status === "selected" ? snapshot.selection.unit.id : void 0;
    const selectedCity = snapshot.selection?.city?.status === "selected" ? snapshot.selection.city.id : void 0;
    const unit = selectedUnit ? arrayOf2(snapshot.units).find((item) => item.id === selectedUnit) : void 0;
    const city = selectedCity ? arrayOf2(snapshot.cities).find((item) => item.id === selectedCity) : void 0;
    const entity = unit ?? city;
    if (!entity || !Number.isInteger(entity.x) || !Number.isInteger(entity.y))
      return { error: "\u5F53\u524D\u6CA1\u6709\u9009\u4E2D\u7684\u57CE\u5E02\u6216\u5355\u4F4D\u3002" };
    return {
      kind: unit ? "unit" : "city",
      id: text3(entity.id),
      name: text3(entity.name),
      x: entity.x,
      y: entity.y
    };
  }
  const entities = focus.kind === "city" ? arrayOf2(snapshot.cities) : arrayOf2(snapshot.units);
  const found = matchEntity(entities, focus.value);
  if ("error" in found) return found;
  return {
    kind: focus.kind,
    id: text3(found.entity.id),
    name: text3(found.entity.name),
    x: numberOf(found.entity.x),
    y: numberOf(found.entity.y)
  };
}
function matchEntity(entities, value) {
  const exactId = entities.find((entity) => entity.id === value);
  if (exactId) return { entity: exactId };
  const exactName = entities.filter((entity) => entity.name === value);
  if (exactName.length === 1) return { entity: exactName[0] };
  const contains = entities.filter(
    (entity) => typeof entity.name === "string" && entity.name.includes(value)
  );
  if (contains.length === 1) return { entity: contains[0] };
  const matched = exactName.length > 1 ? exactName : contains;
  const label = (entity) => `${entity.name ?? entity.type ?? "\u672A\u547D\u540D"} id=${entity.id ?? "?"} (${entity.x},${entity.y}) owner=${entity.ownerPlayerId ?? "?"}`;
  if (matched.length > 1)
    return {
      error: `\u300C${value}\u300D\u5BF9\u5E94\u591A\u4E2A\u76EE\u6807\uFF1A${matched.map(label).join("\uFF1B")}`
    };
  return {
    error: `\u627E\u4E0D\u5230\u300C${value}\u300D\u3002\u53EF\u9009\uFF1A${entities.map(label).join("\uFF1B") || "\u65E0"}`
  };
}
function arrayOf2(value) {
  return Array.isArray(value) ? value.filter((item) => item && typeof item === "object") : [];
}
function isFocusKind(value) {
  return value === "city" || value === "unit" || value === "coord" || value === "selection";
}
function text3(value) {
  return typeof value === "string" && value.length > 0 ? value : void 0;
}
function numberOf(value) {
  return typeof value === "number" ? value : Number.NaN;
}

// tools/copilot/src/prepare.ts
import { createHash as createHash4 } from "node:crypto";
import { mkdir as mkdir4, readFile as readFile5, rm } from "node:fs/promises";

// tools/bridge/src/bridge.ts
import { readFile as readFile4 } from "node:fs/promises";

// tools/bridge/src/parser.ts
import { TextDecoder as TextDecoder2 } from "node:util";

// tools/bridge/src/protocol.ts
var SNAPSHOT_BEGIN = `${LOG_MARKER_PREFIX}_SNAPSHOT_BEGIN`;
var SNAPSHOT_CHUNK = `${LOG_MARKER_PREFIX}_SNAPSHOT_CHUNK`;
var SNAPSHOT_END = `${LOG_MARKER_PREFIX}_SNAPSHOT_END`;
var COPILOT_LOADED = `${LOG_MARKER_PREFIX}_LOADED`;
var COPILOT_DIAGNOSTIC = `${LOG_MARKER_PREFIX}_DIAGNOSTIC`;

// tools/bridge/src/parser.ts
var BridgeParseError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "BridgeParseError";
  }
};
var markers = [SNAPSHOT_BEGIN, SNAPSHOT_CHUNK, SNAPSHOT_END];
function parseLogContent(content) {
  const exportsById = /* @__PURE__ */ new Map();
  for (const [lineOffset, line] of content.split(/\r?\n/).entries()) {
    const lineNumber = lineOffset + 1;
    const marker = markers.find((candidate) => line.includes(candidate));
    if (!marker) {
      continue;
    }
    const payload = parseJsonAfterMarker(line, marker, lineNumber);
    if (marker === SNAPSHOT_BEGIN) {
      const begin = assertBegin(payload, lineNumber);
      const existing = exportsById.get(begin.exportId);
      if (existing) {
        existing.issues.push(`line ${lineNumber}: duplicate begin for exportId ${begin.exportId}`);
        continue;
      }
      exportsById.set(begin.exportId, {
        begin,
        chunks: [],
        lineNumbers: [lineNumber],
        issues: []
      });
      continue;
    }
    if (marker === SNAPSHOT_CHUNK) {
      const chunk = assertChunk(payload, lineNumber);
      const parsed2 = ensureExport(exportsById, chunk.exportId, lineNumber);
      if (parsed2.end) parsed2.issues.push(`line ${lineNumber}: chunk appeared after end for exportId ${chunk.exportId}`);
      parsed2.chunks.push(chunk);
      parsed2.lineNumbers.push(lineNumber);
      continue;
    }
    const end = assertEnd(payload, lineNumber);
    const parsed = ensureExport(exportsById, end.exportId, lineNumber);
    if (parsed.end) {
      parsed.issues.push(`line ${lineNumber}: duplicate end for exportId ${end.exportId}`);
    } else {
      parsed.end = end;
    }
    parsed.lineNumbers.push(lineNumber);
  }
  return [...exportsById.values()];
}
function diagnoseLogContent(content) {
  const loadedLines = [];
  const diagnostics = [];
  const issues = [];
  let parsedExports = [];
  for (const [lineOffset, line] of content.split(/\r?\n/).entries()) {
    const lineNumber = lineOffset + 1;
    if (line.includes(COPILOT_LOADED)) {
      loadedLines.push(lineNumber);
    }
    if (line.includes(COPILOT_DIAGNOSTIC)) {
      try {
        const payload = parseJsonAfterMarker(line, COPILOT_DIAGNOSTIC, lineNumber);
        if (payload && typeof payload === "object" && !Array.isArray(payload)) {
          diagnostics.push({ lineNumber, payload });
        } else {
          issues.push(`line ${lineNumber}: ${COPILOT_DIAGNOSTIC} payload must be an object`);
        }
      } catch (error) {
        issues.push(error.message);
      }
    }
  }
  try {
    parsedExports = parseLogContent(content);
  } catch (error) {
    issues.push(error.message);
  }
  const completeExports = parsedExports.filter(isStructurallyComplete);
  const sortedExports = [...parsedExports].sort((a, b) => Math.max(...a.lineNumbers) - Math.max(...b.lineNumbers));
  const latest = sortedExports[sortedExports.length - 1];
  const exportCompletionDiagnostics = diagnostics.filter((diagnostic) => diagnostic.payload.reason === "exported");
  const latestExportCompletionDiagnostic = exportCompletionDiagnostics[exportCompletionDiagnostics.length - 1];
  for (const parsed of parsedExports) {
    issues.push(...parsed.issues);
    if (!parsed.end) {
      issues.push(`export ${parsed.begin.exportId} has no ${SNAPSHOT_END} line`);
    }
    if (parsed.end && parsed.issues.length === 0) {
      const structureIssue = getChunkStructureIssue(parsed);
      if (structureIssue) issues.push(structureIssue);
    }
  }
  return {
    loadedLines,
    diagnostics,
    exportCompletionDiagnostics,
    latestExportCompletionDiagnostic,
    exportCount: parsedExports.length,
    completeExportCount: completeExports.length,
    incompleteExportCount: parsedExports.length - completeExports.length,
    latestExportId: latest?.begin.exportId,
    issues
  };
}
function assembleLatestCompleteExport(exports) {
  const complete = exports.filter((candidate) => candidate.end).sort((a, b) => Math.max(...a.lineNumbers) - Math.max(...b.lineNumbers));
  if (complete.length === 0) {
    throw new BridgeParseError("No complete civ6-ai-copilot snapshot export found in log.");
  }
  return assembleExport(complete[complete.length - 1]);
}
function assembleExport(parsed) {
  const { begin } = parsed;
  if (!parsed.end) {
    throw new BridgeParseError(`Export ${begin.exportId} has no ${SNAPSHOT_END} line.`);
  }
  if (parsed.issues.length > 0) {
    throw new BridgeParseError(`Export ${begin.exportId} has parse issues: ${parsed.issues.join("; ")}`);
  }
  const structureIssue = getChunkStructureIssue(parsed);
  if (structureIssue) throw new BridgeParseError(structureIssue);
  const payloadBase64 = [...parsed.chunks].sort((a, b) => a.index - b.index).map((chunk) => chunk.data).join("");
  if (!isCanonicalBase64(payloadBase64)) {
    throw new BridgeParseError(`Export ${begin.exportId} contains invalid or non-canonical Base64 data.`);
  }
  const jsonBytes = Buffer.from(payloadBase64, "base64");
  if (jsonBytes.byteLength !== begin.byteLength) {
    throw new BridgeParseError(
      `Export ${begin.exportId} byteLength mismatch: expected ${begin.byteLength}, got ${jsonBytes.byteLength}.`
    );
  }
  let jsonText;
  try {
    jsonText = new TextDecoder2("utf-8", { fatal: true }).decode(jsonBytes);
  } catch (error) {
    throw new BridgeParseError(`Export ${begin.exportId} decoded payload is not valid UTF-8: ${error.message}`);
  }
  let snapshot;
  try {
    snapshot = JSON.parse(jsonText);
  } catch (error) {
    throw new BridgeParseError(
      `Export ${begin.exportId} decoded payload is not valid JSON: ${error.message}`
    );
  }
  const payload = snapshot;
  if (payload?.source?.exportId !== begin.exportId || payload?.source?.protocolVersion !== begin.protocolVersion || payload?.schemaVersion !== begin.schemaVersion) {
    throw new BridgeParseError(`Export ${begin.exportId} payload identity/version does not match BEGIN.`);
  }
  return { exportId: begin.exportId, jsonText, snapshot };
}
function parseJsonAfterMarker(line, marker, lineNumber) {
  const markerIndex = line.indexOf(marker);
  const jsonPart = line.slice(markerIndex + marker.length).trim();
  if (!jsonPart) {
    throw new BridgeParseError(`line ${lineNumber}: ${marker} has no JSON payload.`);
  }
  try {
    return JSON.parse(jsonPart);
  } catch (error) {
    throw new BridgeParseError(`line ${lineNumber}: invalid ${marker} JSON payload: ${error.message}`);
  }
}
function ensureExport(exportsById, exportId, lineNumber) {
  const parsed = exportsById.get(exportId);
  if (parsed) {
    return parsed;
  }
  const placeholder = {
    begin: {
      protocolVersion: PROTOCOL_VERSION,
      exportId,
      schemaVersion: "unknown",
      chunkCount: 0,
      byteLength: 0,
      encoding: "base64-json"
    },
    chunks: [],
    lineNumbers: [lineNumber],
    issues: [`line ${lineNumber}: chunk/end appeared before begin for exportId ${exportId}`]
  };
  exportsById.set(exportId, placeholder);
  return placeholder;
}
function assertBegin(value, lineNumber) {
  const payload = assertObject(value, lineNumber, SNAPSHOT_BEGIN);
  const begin = payload;
  if (begin.protocolVersion !== PROTOCOL_VERSION || typeof begin.exportId !== "string" || begin.exportId.length === 0 || typeof begin.schemaVersion !== "string" || begin.schemaVersion.length === 0 || !Number.isSafeInteger(begin.chunkCount) || begin.chunkCount <= 0 || !Number.isSafeInteger(begin.byteLength) || begin.byteLength <= 0 || begin.encoding !== "base64-json") {
    throw new BridgeParseError(`line ${lineNumber}: invalid ${SNAPSHOT_BEGIN} payload shape.`);
  }
  return begin;
}
function assertChunk(value, lineNumber) {
  const payload = assertObject(value, lineNumber, SNAPSHOT_CHUNK);
  const chunk = payload;
  if (typeof chunk.exportId !== "string" || chunk.exportId.length === 0 || !Number.isSafeInteger(chunk.index) || chunk.index < 0 || typeof chunk.data !== "string") {
    throw new BridgeParseError(`line ${lineNumber}: invalid ${SNAPSHOT_CHUNK} payload shape.`);
  }
  return chunk;
}
function assertEnd(value, lineNumber) {
  const payload = assertObject(value, lineNumber, SNAPSHOT_END);
  const end = payload;
  if (typeof end.exportId !== "string" || end.exportId.length === 0) {
    throw new BridgeParseError(`line ${lineNumber}: invalid ${SNAPSHOT_END} payload shape.`);
  }
  return end;
}
function assertObject(value, lineNumber, marker) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new BridgeParseError(`line ${lineNumber}: ${marker} payload must be an object.`);
  }
  return value;
}
function isCanonicalBase64(value) {
  if (value.length === 0 || value.length % 4 !== 0) {
    return false;
  }
  if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value)) {
    return false;
  }
  return Buffer.from(value, "base64").toString("base64") === value;
}
function isStructurallyComplete(parsed) {
  return Boolean(parsed.end) && parsed.issues.length === 0 && getChunkStructureIssue(parsed) === void 0;
}
function getChunkStructureIssue(parsed) {
  const { begin, chunks } = parsed;
  if (chunks.length !== begin.chunkCount) {
    return `Export ${begin.exportId} expected ${begin.chunkCount} chunks but found ${chunks.length}.`;
  }
  const seen = /* @__PURE__ */ new Set();
  for (const chunk of chunks) {
    if (chunk.index < 0 || chunk.index >= begin.chunkCount) {
      return `Export ${begin.exportId} has out-of-range chunk index ${chunk.index}.`;
    }
    if (seen.has(chunk.index)) {
      return `Export ${begin.exportId} has duplicate chunk index ${chunk.index}.`;
    }
    seen.add(chunk.index);
  }
  return void 0;
}

// tools/bridge/src/writer.ts
import { createHash as createHash3 } from "node:crypto";
import { mkdir as mkdir3, rename as rename2, writeFile as writeFile4 } from "node:fs/promises";
import path5 from "node:path";
async function writeSnapshotOutputs(snapshot, outputDir, metadata) {
  const typed = snapshot;
  const sessionId = sanitizePathPart(String(typed.session?.sessionId ?? "unknown-session"));
  const gameTurn = Number.isInteger(typed.session?.gameTurn) ? String(typed.session?.gameTurn).padStart(4, "0") : "turn";
  const localPlayerId = Number.isInteger(typed.localPlayer?.localPlayerId) ? String(typed.localPlayer?.localPlayerId) : "unknown-player";
  const exportId = sanitizePathPart(metadata.exportId);
  const sessionDir = path5.join(outputDir, sessionId);
  const snapshotPath = path5.join(sessionDir, `turn-${gameTurn}-player-${localPlayerId}-${exportId}.snapshot.json`);
  const latestPath = path5.join(outputDir, "latest.json");
  const manifestPath = path5.join(outputDir, "latest-manifest.json");
  const jsonText = `${JSON.stringify(snapshot, null, 2)}
`;
  const latestChecksumSha256 = createHash3("sha256").update(Buffer.from(jsonText, "utf8")).digest("hex");
  await mkdir3(sessionDir, { recursive: true });
  await mkdir3(outputDir, { recursive: true });
  await atomicWrite(snapshotPath, jsonText);
  await atomicWrite(latestPath, jsonText);
  await atomicWrite(
    manifestPath,
    `${JSON.stringify(
      {
        exportId: metadata.exportId,
        checksumSha256: latestChecksumSha256,
        checksumScope: "latest-json-file",
        snapshotPath,
        latestPath,
        writtenAt: (/* @__PURE__ */ new Date()).toISOString()
      },
      null,
      2
    )}
`
  );
  return { snapshotPath, latestPath, manifestPath };
}
async function atomicWrite(targetPath, content) {
  const tempPath = `${targetPath}.${process.pid}.${Date.now()}.tmp`;
  await writeFile4(tempPath, content, "utf8");
  await rename2(tempPath, targetPath);
}
function sanitizePathPart(value) {
  return value.replace(/[^a-zA-Z0-9._-]+/g, "_").replace(/^[._]+|[._]+$/g, "") || "unknown";
}

// tools/bridge/src/bridge.ts
async function runBridgeOnce(options2) {
  let diagnostics;
  try {
    const logContent = await readFile4(options2.inputLog, "utf8");
    diagnostics = diagnoseLogContent(logContent);
    if (options2.diagnoseOnly) {
      return {
        ok: diagnostics.issues.length === 0,
        diagnostics,
        diagnoseOnly: true,
        exitCode: diagnostics.issues.length === 0 ? 0 : 1
      };
    }
    const parsedExports = parseLogContent(logContent);
    const assembled = assembleLatestCompleteExport(parsedExports);
    if (options2.skipExportId && assembled.exportId === options2.skipExportId) {
      return {
        ok: true,
        exportId: assembled.exportId,
        skipped: true,
        reason: "already-written",
        diagnostics,
        exitCode: 0
      };
    }
    const validation = await validateSnapshotObject(assembled.snapshot);
    if (!validation.ok && !options2.allowInvalid) {
      return {
        ok: false,
        exportId: assembled.exportId,
        validation,
        diagnostics,
        exitCode: 2
      };
    }
    const written = await writeSnapshotOutputs(assembled.snapshot, options2.outputDir, {
      exportId: assembled.exportId
    });
    return {
      ok: validation.ok,
      exportId: assembled.exportId,
      validation,
      written,
      diagnostics,
      exitCode: validation.ok || options2.allowInvalid ? 0 : 2
    };
  } catch (error) {
    return {
      ok: false,
      error: error.message,
      diagnostics,
      exitCode: 1
    };
  }
}

// tools/tuner-bridge/src/nexus-client.ts
import net from "node:net";
import { randomUUID } from "node:crypto";
var TAG_HANDSHAKE = 4;
var TAG_COMMAND = 3;
var TAG_OUTPUT = 4294967295;
var TunerProtocolError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "TunerProtocolError";
  }
};
var TunerClient = class _TunerClient {
  constructor(socket, options2) {
    this.socket = socket;
    this.host = options2.host;
    this.port = options2.port;
    this.timeoutMs = options2.timeoutMs;
  }
  socket;
  host;
  port;
  timeoutMs;
  states = /* @__PURE__ */ new Map();
  buffer = Buffer.alloc(0);
  static async connect(options2 = {}) {
    const host = options2.host ?? "127.0.0.1";
    const ports = options2.ports?.length ? options2.ports : [4318, 4319];
    const timeoutMs = options2.timeoutMs ?? 8e3;
    const appName = options2.appName ?? "civ6-ai-copilot";
    const errors = [];
    for (const port of ports) {
      let socket;
      try {
        socket = await connectSocket(host, port, timeoutMs);
        socket.setNoDelay(true);
        const client = new _TunerClient(socket, { host, port, timeoutMs });
        await client.sendFrame(TAG_HANDSHAKE, `APP:${appName}`);
        await client.sendFrame(TAG_HANDSHAKE, "LSQ:");
        await client.readStateList();
        if (client.states.size > 0) {
          return client;
        }
        errors.push(`${port}: connected but no Lua states`);
        client.close();
      } catch (error) {
        socket?.destroy();
        errors.push(`${port}: ${error.message}`);
      }
    }
    throw new TunerProtocolError(`no usable Civ6 tuner port: ${errors.join("; ")}`);
  }
  info() {
    return {
      host: this.host,
      port: this.port,
      stateCount: this.states.size
    };
  }
  close() {
    this.socket.destroy();
  }
  async run(state, lua, options2 = {}) {
    const stateIndex = typeof state === "number" ? state : this.states.get(state);
    if (stateIndex === void 0) {
      throw new TunerProtocolError(`unknown Lua state ${JSON.stringify(state)}; available states: ${[...this.states.keys()].join(", ")}`);
    }
    const sentinel = `__CIV6_AI_COPILOT_TUNER_SENTINEL_${randomUUID().replace(/-/g, "")}`;
    await this.sendFrame(TAG_COMMAND, `CMD:${stateIndex}:${lua}
print("${sentinel}")`);
    const output = [];
    while (true) {
      const frame = await this.readFrame(options2.timeoutMs);
      if (frame.tag !== TAG_OUTPUT) {
        continue;
      }
      const text5 = decodeOutput(frame.payload);
      const sentinelIndex = text5.indexOf(sentinel);
      if (sentinelIndex >= 0) {
        const beforeSentinel = text5.slice(0, sentinelIndex);
        if (beforeSentinel.length > 0) {
          output.push(beforeSentinel);
        }
        break;
      }
      output.push(text5);
    }
    return output.join("\n");
  }
  async readStateList() {
    for (let attempt = 0; attempt < 8; attempt += 1) {
      const frame = await this.readFrame();
      if (frame.tag !== TAG_HANDSHAKE) {
        continue;
      }
      const states = parseStateList(frame.payload);
      if (states.size > 0) {
        this.states.clear();
        for (const [name, index] of states) {
          this.states.set(name, index);
        }
        return;
      }
    }
  }
  async sendFrame(tag, text5) {
    const payload = Buffer.from(`${text5}\0`, "utf8");
    const frame = Buffer.alloc(8 + payload.byteLength);
    frame.writeUInt32LE(payload.byteLength, 0);
    frame.writeUInt32LE(tag >>> 0, 4);
    payload.copy(frame, 8);
    await new Promise((resolve, reject) => {
      this.socket.write(frame, (error) => {
        if (error) {
          reject(error);
        } else {
          resolve();
        }
      });
    });
  }
  async readFrame(timeoutMs = this.timeoutMs) {
    while (true) {
      const frame = this.takeFrame();
      if (frame) {
        return frame;
      }
      await this.readMore(timeoutMs);
    }
  }
  takeFrame() {
    if (this.buffer.byteLength < 8) {
      return void 0;
    }
    const length = this.buffer.readUInt32LE(0);
    if (this.buffer.byteLength < 8 + length) {
      return void 0;
    }
    const tag = this.buffer.readUInt32LE(4);
    const payload = this.buffer.subarray(8, 8 + length);
    this.buffer = this.buffer.subarray(8 + length);
    return { tag, payload };
  }
  async readMore(timeoutMs) {
    await new Promise((resolve, reject) => {
      const cleanup = () => {
        clearTimeout(timer);
        this.socket.off("data", onData);
        this.socket.off("error", onError);
        this.socket.off("close", onClose);
      };
      const onData = (chunk) => {
        this.buffer = Buffer.concat([this.buffer, chunk]);
        cleanup();
        resolve();
      };
      const onError = (error) => {
        cleanup();
        reject(error);
      };
      const onClose = () => {
        cleanup();
        reject(new TunerProtocolError("tuner socket closed"));
      };
      const timer = setTimeout(() => {
        cleanup();
        reject(new TunerProtocolError(`timed out waiting for tuner frame after ${timeoutMs}ms`));
      }, timeoutMs);
      this.socket.once("data", onData);
      this.socket.once("error", onError);
      this.socket.once("close", onClose);
    });
  }
};
function chooseDefaultState(states) {
  for (const preferred of ["civ6_ai_copilot", "InGame", "GameCore_Tuner", "Main State"]) {
    if (states.has(preferred)) {
      return preferred;
    }
  }
  return [...states.keys()].find((name) => /civ6_ai_copilot|copilot/i.test(name)) ?? [...states.keys()][0];
}
function parseStateList(payload) {
  const tokens = payload.toString("utf8").split("\0").filter((token) => token.length > 0);
  const states = /* @__PURE__ */ new Map();
  for (let index = 0; index < tokens.length - 1; index += 2) {
    const stateIndex = Number.parseInt(tokens[index], 10);
    const name = tokens[index + 1];
    if (Number.isInteger(stateIndex) && name) {
      states.set(name, stateIndex);
    }
  }
  return states;
}
function decodeOutput(payload) {
  const parts = payload.toString("utf8").split("\0");
  return parts.length >= 2 ? parts[1] : parts[0] ?? "";
}
async function connectSocket(host, port, timeoutMs) {
  return new Promise((resolve, reject) => {
    const socket = net.createConnection({ host, port });
    const cleanup = () => {
      clearTimeout(timer);
      socket.off("connect", onConnect);
      socket.off("error", onError);
    };
    const onConnect = () => {
      cleanup();
      resolve(socket);
    };
    const onError = (error) => {
      cleanup();
      reject(error);
    };
    const timer = setTimeout(() => {
      cleanup();
      socket.destroy();
      reject(new TunerProtocolError(`connection timed out after ${timeoutMs}ms`));
    }, timeoutMs);
    socket.once("connect", onConnect);
    socket.once("error", onError);
  });
}

// tools/tuner-bridge/src/tuner-bridge.ts
var TUNER_ERROR_MARKER = "CIV6_AI_COPILOT_TUNER_ERROR";
var READ_CACHED_EXPORT_LUA = `
local ns = ExposedMembers and ExposedMembers.Civ6AICopilot or nil
local latest = ns and ns.latestExport or nil
if latest == nil then
  print('${TUNER_ERROR_MARKER} {"reason":"no-cached-export"}')
elseif latest.beginJson == nil or latest.chunkJsons == nil or latest.endJson == nil then
  print('${TUNER_ERROR_MARKER} {"reason":"malformed-cached-export"}')
else
  print("CIV6_AI_COPILOT_LOADED version=" .. tostring(latest.modVersion or "unknown") .. " transport=tuner-cache")
  print("CIV6_AI_COPILOT_SNAPSHOT_BEGIN " .. tostring(latest.beginJson))
  for index = 1, #latest.chunkJsons do
    print("CIV6_AI_COPILOT_SNAPSHOT_CHUNK " .. tostring(latest.chunkJsons[index]))
  end
  print("CIV6_AI_COPILOT_SNAPSHOT_END " .. tostring(latest.endJson))
  if latest.diagnosticJson ~= nil then
    print("CIV6_AI_COPILOT_DIAGNOSTIC " .. tostring(latest.diagnosticJson))
  end
end
`;
async function runTunerBridgeOnce(options2) {
  let client;
  let tuner;
  let diagnostics;
  try {
    client = await TunerClient.connect({
      host: options2.host,
      ports: options2.ports,
      timeoutMs: options2.timeoutMs,
      appName: "civ6-ai-copilot"
    });
    const state = options2.state ?? chooseDefaultState(client.states);
    if (!state) {
      throw new Error("no Lua states were reported by the tuner socket");
    }
    tuner = {
      ...client.info(),
      state
    };
    const output = await client.run(state, READ_CACHED_EXPORT_LUA, {
      timeoutMs: options2.timeoutMs
    });
    diagnostics = diagnoseLogContent(output);
    const tunerError = extractTunerError(output);
    if (tunerError) {
      return {
        ok: false,
        error: tunerError,
        diagnostics,
        tuner,
        exitCode: 1
      };
    }
    if (options2.diagnoseOnly) {
      return {
        ok: diagnostics.issues.length === 0,
        diagnostics,
        diagnoseOnly: true,
        tuner,
        exitCode: diagnostics.issues.length === 0 ? 0 : 1
      };
    }
    const assembled = assembleLatestCompleteExport(parseLogContent(output));
    if (options2.skipExportId && assembled.exportId === options2.skipExportId) {
      return {
        ok: true,
        exportId: assembled.exportId,
        skipped: true,
        reason: "already-written",
        diagnostics,
        tuner,
        exitCode: 0
      };
    }
    const validation = await validateSnapshotObject(assembled.snapshot);
    if (!validation.ok && !options2.allowInvalid) {
      return {
        ok: false,
        exportId: assembled.exportId,
        validation,
        diagnostics,
        tuner,
        exitCode: 2
      };
    }
    const written = await writeSnapshotOutputs(assembled.snapshot, options2.outputDir, {
      exportId: assembled.exportId
    });
    return {
      ok: validation.ok,
      exportId: assembled.exportId,
      validation,
      written,
      diagnostics,
      tuner,
      exitCode: validation.ok || options2.allowInvalid ? 0 : 2
    };
  } catch (error) {
    return {
      ok: false,
      error: error.message,
      diagnostics,
      tuner,
      exitCode: 1
    };
  } finally {
    client?.close();
  }
}
function extractTunerError(output) {
  const line = output.split(/\r?\n/).find((candidate) => candidate.includes(TUNER_ERROR_MARKER));
  if (!line) {
    return void 0;
  }
  const jsonText = line.slice(line.indexOf(TUNER_ERROR_MARKER) + TUNER_ERROR_MARKER.length).trim();
  try {
    const parsed = JSON.parse(jsonText);
    return `civ6-ai-copilot tuner cache unavailable: ${String(parsed.reason ?? "unknown")}`;
  } catch {
    return `civ6-ai-copilot tuner cache unavailable: ${jsonText || "unknown"}`;
  }
}

// tools/copilot/src/prepare.ts
async function runCopilotRefresh(paths, options2) {
  const requestedMode = options2.refreshMode ?? "auto";
  const mode = resolveRefreshMode(requestedMode, paths.platform);
  if (mode === "none") {
    return {
      requestedMode,
      mode,
      attempted: false,
      ok: true,
      exitCode: 0,
      summary: "\u5DF2\u4F7F\u7528\u73B0\u6709 snapshot \u76EE\u5F55\u3002"
    };
  }
  const currentExportId = await readCurrentExportId(paths.snapshotDir);
  if (mode === "tuner") {
    const result2 = await runTunerBridgeOnce({
      outputDir: paths.snapshotDir,
      host: options2.host,
      ports: options2.port ? [options2.port] : void 0,
      state: options2.state ?? LUA_STATE_NAME,
      timeoutMs: options2.timeoutMs,
      allowInvalid: options2.allowInvalid,
      skipExportId: currentExportId
    });
    return {
      requestedMode,
      mode,
      attempted: true,
      ok: result2.ok,
      exitCode: result2.exitCode,
      summary: summarizeRefreshResult(result2),
      result: result2
    };
  }
  const result = await runBridgeOnce({
    inputLog: paths.luaLogPath,
    outputDir: paths.snapshotDir,
    allowInvalid: options2.allowInvalid,
    skipExportId: currentExportId
  });
  return {
    requestedMode,
    mode,
    attempted: true,
    ok: result.ok,
    exitCode: result.exitCode,
    summary: summarizeRefreshResult(result),
    result
  };
}
function resolveRefreshMode(mode, platform) {
  if (mode !== "auto") {
    return mode;
  }
  return platform === "darwin" ? "tuner" : "bridge";
}
function summarizeRefreshResult(result) {
  if (result.ok && "exportId" in result) {
    if ("skipped" in result && result.skipped) {
      return `\u5DF2\u662F\u6700\u65B0\u5BFC\u51FA ${result.exportId}\u3002`;
    }
    return `\u5DF2\u5199\u5165\u5BFC\u51FA ${result.exportId}\u3002`;
  }
  if (result.ok && "diagnoseOnly" in result) {
    return "\u8BCA\u65AD\u5B8C\u6210\u3002";
  }
  if (!result.ok && "error" in result) {
    return result.error;
  }
  return result.ok ? "\u5B8C\u6210\u3002" : "\u672A\u80FD\u5B8C\u6210\u53D6\u6570\u3002";
}
async function readCurrentExportId(snapshotDir) {
  try {
    const [manifestText, latestText] = await Promise.all([
      readFile5(`${snapshotDir}/latest-manifest.json`, "utf8"),
      readFile5(`${snapshotDir}/latest.json`, "utf8")
    ]);
    const manifest = JSON.parse(manifestText);
    const latest = JSON.parse(latestText);
    const exportId = typeof manifest.exportId === "string" ? manifest.exportId : void 0;
    if (!exportId || latest.source?.exportId !== exportId) return void 0;
    if (typeof manifest.checksumSha256 === "string") {
      const checksum = createHash4("sha256").update(Buffer.from(latestText, "utf8")).digest("hex");
      if (checksum !== manifest.checksumSha256) return void 0;
    }
    return exportId;
  } catch {
    return void 0;
  }
}

// tools/copilot/src/context.ts
var MODULE_TO_KEYS = {
  meta: ["source", "session"],
  localPlayer: ["localPlayer"],
  selection: ["selection"],
  cities: ["cities"],
  units: ["units"],
  governors: ["governors"],
  trade: ["trade"],
  cityStates: ["cityStates"],
  techs: ["techs"],
  civics: ["civics"],
  government: ["government"],
  policies: ["government"],
  resources: ["resources"],
  diplomacyPublic: ["diplomacy"],
  visibleMap: ["visibleMap"],
  economy: ["economy"]
};
var KNOWN_MODULES = Object.keys(MODULE_TO_KEYS);
async function runCopilotContext(options2 = {}) {
  const modules = normalizeModules(options2.modules);
  const paths = buildCiv6AICopilotPaths({
    platform: options2.platform,
    homeDir: options2.homeDir,
    civ6UserDataDir: options2.civ6UserDataDir,
    modsDir: options2.modsDir,
    logsDir: options2.logsDir,
    luaLogPath: options2.luaLogPath,
    codexHome: options2.codexHome,
    snapshotDir: options2.snapshotDir,
    question: options2.question,
    requiredModules: modules
  });
  await mkdir5(paths.snapshotDir, { recursive: true });
  const refresh = await runCopilotRefresh(paths, options2);
  if (refresh.attempted && !refresh.ok) {
    const status = noCompletedExport(refreshText(refresh)) ? "needs-game-refresh" : "runtime-error";
    return incomplete(status, options2.question, modules, refresh, [refreshText(refresh)], refreshActions(status, refresh, paths));
  }
  const latestPath = path6.join(paths.snapshotDir, "latest.json");
  let snapshotText = "";
  try {
    snapshotText = await readFile6(latestPath, "utf8");
  } catch {
    return incomplete(
      "needs-game-refresh",
      options2.question,
      modules,
      refresh,
      ["\u6E38\u620F\u91CC\u8FD8\u6CA1\u6709\u4E00\u4EFD\u5199\u5B8C\u7684\u6218\u60C5\u5BFC\u51FA\u3002"],
      [
        "\u5728 Civ6 \u5DE6\u4E0A\u526F\u5B98\u5165\u53E3\u6253\u5F00\u300C\u6218\u60C5\u7B80\u62A5\u300D\uFF0C\u70B9\u51FB\u300C\u66F4\u65B0\u6218\u60C5\u300D\u3002",
        "\u770B\u5230\u201C\u7B80\u62A5\u5DF2\u6C47\u603B\uFF0C\u53EF\u7EE7\u7EED\u7531AI\u526F\u5B98\u5206\u6790\u3002\u201D\u540E\uFF0C\u518D\u7528\u540C\u6837\u7684\u6A21\u5757\u91CD\u65B0\u83B7\u53D6\u3002"
      ]
    );
  }
  let snapshot;
  try {
    snapshot = JSON.parse(snapshotText);
  } catch (error) {
    return incomplete("runtime-error", options2.question, modules, refresh, [`latest.json \u4E0D\u662F\u6709\u6548 JSON\uFF1A${error.message}`], [
      "\u91CD\u65B0\u70B9\u51FB\u300C\u66F4\u65B0\u6218\u60C5\u300D\uFF0C\u5F85\u9762\u677F\u663E\u793A\u5DF2\u6C47\u603B\u540E\u518D\u83B7\u53D6\u3002"
    ]);
  }
  const validation = await validateSnapshotObject(snapshot);
  if (!validation.ok) {
    return incomplete("runtime-error", options2.question, modules, refresh, [
      ...validation.schemaErrors,
      ...validation.fairnessIssues.map((issue) => `${issue.path} ${issue.message}`)
    ], ["\u8FD9\u6B21\u5BFC\u51FA\u672A\u901A\u8FC7\u53EF\u89C1\u6027\u6216\u7ED3\u6784\u6821\u9A8C\uFF0C\u4E0D\u8981\u57FA\u4E8E\u5B83\u7ED9\u51FA\u5BF9\u5C40\u5EFA\u8BAE\u3002"]);
  }
  const compatIssue = incompatibleCompat(snapshot);
  if (compatIssue) {
    return incomplete("runtime-error", options2.question, modules, refresh, [compatIssue], [
      "\u5347\u7EA7 civ6-ai-copilot Mod \u548C\u672C\u5730\u5DE5\u5177\uFF0C\u4F7F\u4E8C\u8005\u7684 major.minor \u7248\u672C\u4E00\u81F4\u540E\u518D\u6C47\u603B\u3002"
    ]);
  }
  const manifest = await readManifest(paths.snapshotDir, snapshotText, snapshot);
  if (manifest.issues.length > 0) {
    return incomplete("runtime-error", options2.question, modules, refresh, manifest.issues, [
      "\u5F53\u524D\u6218\u60C5\u6587\u4EF6\u548C manifest \u4E0D\u4E00\u81F4\u3002\u91CD\u65B0\u70B9\u51FB\u300C\u66F4\u65B0\u6218\u60C5\u300D\u540E\u518D\u83B7\u53D6\u3002"
    ]);
  }
  const mapSpecs = options2.mapSpecs ?? [];
  const decision = buildDecisionBrief(snapshot);
  const gaps = [...decision.gaps];
  if (modules.length > 0) {
    gaps.push({
      kind: "partial",
      subject: "module",
      effect: "\u539F\u59CB\u6A21\u5757\u4E0D\u518D\u653E\u5165\u4E0A\u4E0B\u6587\u3002\u4F7F\u7528\u7B80\u62A5\u3001--city\u3001--unit \u6216 --map\u3002"
    });
  }
  const detail = {};
  if (options2.city) {
    const expanded = expandCity(snapshot, options2.city);
    if (expanded.gap) gaps.push(expanded.gap);
    if (expanded.detail) detail.city = expanded.detail;
  }
  if (options2.unit) {
    const expanded = expandUnit(snapshot, options2.unit);
    if (expanded.gap) gaps.push(expanded.gap);
    if (expanded.detail) detail.unit = expanded.detail;
  }
  if (options2.adjacentUnits) {
    detail.adjacentUnits = adjacentOwnUnits(snapshot);
  }
  let mapViews;
  if (mapSpecs.length > 0) {
    const exportId = text4(snapshot.source?.exportId) ?? "current";
    const built = await buildMapViews(snapshot, mapSpecs, path6.join(paths.snapshotDir, "map-views", exportId.replace(/[^\w.-]+/g, "_")));
    mapViews = built.views;
    gaps.push(...built.gaps.map((effect) => ({ kind: "partial", subject: "map", effect })));
  }
  let artifacts;
  const warnings = [...manifest.warnings];
  if (options2.raw) {
    const exportId = (text4(snapshot.source?.exportId) ?? "current").replace(/[^\w.-]+/g, "_");
    const rawPath = path6.join(paths.snapshotDir, "raw", `${exportId}.json`);
    await mkdir5(path6.dirname(rawPath), { recursive: true });
    await writeFile5(rawPath, snapshotText, "utf8");
    artifacts = { raw: { path: rawPath } };
  }
  if (options2.renderMapPath) {
    try {
      await mkdir5(path6.dirname(options2.renderMapPath), { recursive: true });
      const rendered = await renderSnapshotMapToFile(latestPath, options2.renderMapPath);
      artifacts = { ...artifacts, visibleMap: { path: options2.renderMapPath, tiles: rendered.counts.tiles } };
    } catch (error) {
      warnings.push(`visible-map.svg \u6E32\u67D3\u5931\u8D25\uFF1A${error.message}`);
    }
  }
  return {
    contractVersion: "1",
    status: "ready",
    readyForCopilot: true,
    exitCode: 0,
    generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    query: options2.question,
    modules: modulesInSnapshot(snapshot),
    identity: identityOf(snapshot),
    refresh: compactRefresh(refresh),
    diagnostics: { issues: [], warnings },
    gaps,
    brief: decision.brief,
    detail: Object.keys(detail).length > 0 ? detail : void 0,
    artifacts,
    mapViews,
    userActions: []
  };
}
function modulesInSnapshot(snapshot) {
  const declared = Array.isArray(snapshot.modules) ? snapshot.modules.filter((name) => typeof name === "string") : [];
  const knownDeclared = declared.filter((name) => KNOWN_MODULES.includes(name));
  return knownDeclared.length > 0 ? knownDeclared : KNOWN_MODULES.filter((name) => moduleInExport(snapshot, name));
}
function moduleInExport(snapshot, moduleName) {
  if (Array.isArray(snapshot.modules) && snapshot.modules.includes(moduleName)) return true;
  return (MODULE_TO_KEYS[moduleName] ?? []).some((key) => snapshot[key] !== void 0);
}
function incomplete(status, query, modules, refresh, issues, userActions) {
  return {
    contractVersion: "1",
    status,
    readyForCopilot: false,
    exitCode: status === "needs-game-refresh" ? 2 : 1,
    generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    query,
    modules,
    refresh: compactRefresh(refresh),
    diagnostics: { issues, warnings: [] },
    gaps: [],
    userActions
  };
}
function identityOf(snapshot) {
  return {
    exportId: text4(snapshot.source?.exportId),
    sessionId: text4(snapshot.session?.sessionId),
    gameTurn: Number.isInteger(snapshot.session?.gameTurn) ? snapshot.session.gameTurn : void 0,
    exportedAt: text4(snapshot.exportedAt),
    modVersion: text4(snapshot.source?.modVersion),
    compatVersion: text4(snapshot.source?.compatVersion),
    protocolVersion: text4(snapshot.source?.protocolVersion),
    schemaVersion: text4(snapshot.schemaVersion)
  };
}
function incompatibleCompat(snapshot) {
  const declared = text4(snapshot.source?.compatVersion);
  const inferred = text4(snapshot.source?.modVersion) ? compatFromVersion(String(snapshot.source.modVersion)) : void 0;
  const snapshotCompat = declared ?? inferred;
  if (!snapshotCompat) return "snapshot \u672A\u63D0\u4F9B source.compatVersion\uFF0C\u4E14\u65E0\u6CD5\u4ECE source.modVersion \u63A8\u5BFC\u517C\u5BB9\u7248\u672C\u3002";
  if (snapshotCompat !== COMPAT_VERSION) {
    return `snapshot \u517C\u5BB9\u7248\u672C\u662F ${snapshotCompat}\uFF0C\u5F53\u524D\u5DE5\u5177\u9700\u8981 ${COMPAT_VERSION}\u3002`;
  }
  return void 0;
}
async function readManifest(snapshotDir, snapshotText, snapshot) {
  const manifestPath = path6.join(snapshotDir, "latest-manifest.json");
  let manifestText = "";
  try {
    manifestText = await readFile6(manifestPath, "utf8");
  } catch {
    return { issues: [], warnings: ["\u6CA1\u6709\u627E\u5230 latest-manifest.json\uFF1B\u7EE7\u7EED\u4F7F\u7528\u8FD9\u6B21\u5BFC\u51FA\u3002"] };
  }
  let manifest;
  try {
    manifest = JSON.parse(manifestText);
  } catch (error) {
    return { issues: [`latest-manifest.json \u4E0D\u662F\u6709\u6548 JSON\uFF1A${error.message}`], warnings: [] };
  }
  const issues = [];
  const checksum = createHash5("sha256").update(Buffer.from(snapshotText, "utf8")).digest("hex");
  if (manifest.checksumScope !== "latest-json-file") issues.push("latest-manifest.json \u7684 checksumScope \u4E0D\u662F latest-json-file\u3002");
  if (manifest.checksumSha256 !== checksum) issues.push("latest-manifest.json checksumSha256 \u4E0E latest.json \u5185\u5BB9\u4E0D\u4E00\u81F4\u3002");
  if (typeof manifest.exportId === "string" && text4(snapshot.source?.exportId) && manifest.exportId !== snapshot.source.exportId) {
    issues.push("latest-manifest.json exportId \u4E0E snapshot.source.exportId \u4E0D\u4E00\u81F4\u3002");
  }
  return { issues, warnings: [] };
}
function compactRefresh(refresh) {
  const result = refresh.result;
  return {
    mode: refresh.mode,
    attempted: refresh.attempted,
    ok: refresh.ok,
    reused: Boolean(result && "skipped" in result && result.skipped),
    exportId: result && "exportId" in result ? result.exportId : void 0
  };
}
function refreshText(refresh) {
  const result = refresh.result;
  if (result && "error" in result && result.error) return result.error;
  return refresh.summary;
}
function noCompletedExport(text5) {
  return /no-cached-export|No complete civ6-ai-copilot snapshot|没有找到 snapshot/i.test(text5);
}
function refreshActions(status, refresh, paths) {
  if (status === "needs-game-refresh") {
    return [
      "\u5728 Civ6 \u5DE6\u4E0A\u526F\u5B98\u5165\u53E3\u6253\u5F00\u300C\u6218\u60C5\u7B80\u62A5\u300D\uFF0C\u70B9\u51FB\u300C\u66F4\u65B0\u6218\u60C5\u300D\u3002",
      "\u770B\u5230\u201C\u7B80\u62A5\u5DF2\u6C47\u603B\uFF0C\u53EF\u7EE7\u7EED\u7531AI\u526F\u5B98\u5206\u6790\u3002\u201D\u540E\uFF0C\u518D\u7528\u540C\u6837\u7684\u6A21\u5757\u91CD\u65B0\u83B7\u53D6\u3002"
    ];
  }
  const where = refresh.mode === "bridge" ? `\u65E5\u5FD7\uFF1A${paths.luaLogPath}` : "Tuner \u8FDE\u63A5";
  return [`\u8BFB\u53D6\u5F53\u524D\u6218\u60C5\u5931\u8D25\uFF08${where}\uFF09\uFF1A${refreshText(refresh)}`, "\u786E\u8BA4\u6E38\u620F\u6B63\u5728\u8FD0\u884C\uFF0C\u5E76\u4E14\u672C\u673A\u5DE5\u5177\u53EF\u4EE5\u8BFB\u53D6\u65E5\u5FD7\u6216 Tuner\u3002"];
}
function normalizeModules(values) {
  return [...new Set((values ?? []).map((value) => value.trim()).filter(Boolean))];
}
function text4(value) {
  return typeof value === "string" && value.length > 0 ? value : void 0;
}

// tools/copilot/src/context-cli.ts
program.name("civ6-ai-copilot-context").description("Return one canonical, validated Civ6 context payload for Agent analysis.").option("--query <text>", "The player's question. Stored for the agent; it does not select modules.").option("--module <module>", "Ignored for output. Raw modules are not inlined; use --city, --unit, --map, or --raw.", collectList, []).option("--city <name>", "Expand one city by name or id.").option("--unit <name>", "Expand one unit by name or id.").option("--raw", "Write the raw export to a file and return its path only.", false).option("--adjacent-units", "Add odd-r adjacent tiles for the local player's units.", false).option("--render-map <path>", "Write a player-visible hex SVG for this export.").option("--map <spec>", "Map view. Repeat. world | region[:city|unit|coord|selection:value[:radius]] | local[:...]. Region defaults to radius 8, local to 5, maximum 20.", (value, previous) => [...previous, value], []).option("--platform <platform>", "Target platform: win32, darwin, or linux. Defaults to the current platform.").option("--home <dir>", "Target user's home directory. Defaults to the current user's home.").option("--civ6-user-data-dir <dir>", "Override the Civ6 user-data root.").option("--mods-dir <dir>", "Override the Civ6 Mods directory.").option("--logs-dir <dir>", "Override the Civ6 Logs directory.").option("--lua-log <path>", "Override the full Civilization VI Lua.log path.").option("--codex-home <dir>", "Codex home directory. Defaults to <home>/.codex.").option("--snapshot-dir <dir>", "Snapshot output directory.").option("--refresh <mode>", "Snapshot refresh mode: auto, tuner, bridge, or none.", "auto").option("--host <host>", "Tuner host.", "127.0.0.1").option("--port <port>", "Specific tuner port; defaults to trying 4318 then 4319.", parsePort).option("--state <name>", "Lua state to read from; defaults to project luaStateName.").option("--timeout-ms <ms>", "Socket read/write timeout.", parsePositiveInteger, 8e3).option("--allow-invalid", "Allow refresh to write an invalid snapshot for diagnostics.", false).addOption(new Option("--question <text>", "Legacy alias for --query.").hideHelp()).parse();
var options = program.opts();
if (!isRefreshMode(options.refresh)) {
  program.error("--refresh must be one of: auto, tuner, bridge, none");
}
var report = await runCopilotContext({
  question: options.query ?? options.question,
  modules: options.module,
  adjacentUnits: options.adjacentUnits,
  renderMapPath: options.renderMap,
  mapSpecs: options.map,
  city: options.city,
  unit: options.unit,
  raw: options.raw,
  platform: options.platform,
  homeDir: options.home,
  civ6UserDataDir: options.civ6UserDataDir,
  modsDir: options.modsDir,
  logsDir: options.logsDir,
  luaLogPath: options.luaLog,
  codexHome: options.codexHome,
  snapshotDir: options.snapshotDir,
  refreshMode: options.refresh,
  host: options.host,
  port: options.port,
  state: options.state,
  timeoutMs: options.timeoutMs,
  allowInvalid: options.allowInvalid
});
console.log(JSON.stringify(report, null, 2));
if (report.exitCode !== 0) process.exitCode = report.exitCode;
function isRefreshMode(value) {
  return value === "auto" || value === "tuner" || value === "bridge" || value === "none";
}
function parsePort(value) {
  const port = Number.parseInt(value, 10);
  if (!Number.isInteger(port) || port <= 0 || port > 65535) throw new Error("--port must be an integer from 1 to 65535");
  return port;
}
function parsePositiveInteger(value) {
  const parsed = Number.parseInt(value, 10);
  if (!Number.isInteger(parsed) || parsed <= 0) throw new Error("value must be a positive integer");
  return parsed;
}
function collectList(value, previous = []) {
  return [...previous, ...value.split(",").map((item) => item.trim()).filter(Boolean)];
}
