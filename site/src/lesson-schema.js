const KINDS = ["lab", "exercise", "walkthrough"];
export const NODE_KINDS = ["browser", "attacker", "server", "db", "service", "bot", "router", "switch", "l3switch", "hub", "firewall", "ap", "wlc", "pc", "laptop", "phone", "printer", "ipphone", "modem", "cloud"];
export const LINK_MEDIA = ["copper", "fiber", "trunk", "wireless", "serial"];
export const CABLES = ["copper-straight", "copper-cross", "fiber", "serial", "console"];
export const OSES = ["windows", "macos", "linux"];

const blank = (v) => typeof v !== "string" || v.trim() === "";

const validFacts = (facts) =>
  Array.isArray(facts) &&
  facts.every((f) => f && !blank(f.label) && (typeof f.value === "number" || typeof f.value === "string"));

const BLOCK_KINDS = ["p", "code", "tip", "warn", "try"];
export const CODE_LANGS = ["ios", "bash", "powershell", "text", "json", "yaml", "python", "http"];

const WHERE = /^(host|device:[A-Za-z0-9][A-Za-z0-9_.-]{0,40})$/;
const validWhere = (v) => typeof v === "string" && WHERE.test(v);

const validBlock = (block, allowWhere = false) => {
  if (block === null || typeof block !== "object") return false;
  const kinds = BLOCK_KINDS.filter((kind) => block[kind] !== undefined);
  if (kinds.length !== 1 || typeof block[kinds[0]] !== "string") return false;
  if (block.lang !== undefined && (kinds[0] !== "code" || !CODE_LANGS.includes(block.lang))) return false;
  if (block.where !== undefined && !(allowWhere && kinds[0] === "code")) return false;
  if (block.os !== undefined && (kinds[0] !== "code" || !OSES.includes(block.os))) return false;
  return Object.keys(block).every((key) => key === kinds[0] || key === "lang" || key === "where" || key === "os");
};

const blockErrors = (blocks, where, err, allowWhere = false) => {
  if (!Array.isArray(blocks)) {
    err(`${where} must be a list of blocks`);
    return;
  }
  blocks.forEach((block, j) => {
    if (!validBlock(block, allowWhere)) err(`${where} block ${j} is invalid`);
  });
};

const HTTP_PARTS = ["request", "server", "response"];

const validHttp = (http) =>
  http !== null &&
  typeof http === "object" &&
  HTTP_PARTS.some((part) => typeof http[part] === "string") &&
  [...HTTP_PARTS, "note"].every((part) => http[part] === undefined || typeof http[part] === "string");

const isString = (v) => typeof v === "string";
const strings = (v) => Array.isArray(v) && v.every(isString);
const onlyKeys = (obj, keys) => Object.keys(obj).every((key) => keys.includes(key));
const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

const RESULT_BLOCKS = {
  h: isString,
  p: isString,
  button: isString,
  alert: isString,
  img: isString,
  row: (v) => strings(v) && v.length === 2,
  table: (v) => isObject(v) && onlyKeys(v, ["head", "rows"]) && strings(v.head) && Array.isArray(v.rows) && v.rows.every((row) => strings(row) && row.length === v.head.length),
  field: (v) => isObject(v) && onlyKeys(v, ["label", "value"]) && isString(v.label) && isString(v.value),
};

const validResultBlock = (block) => {
  if (!isObject(block)) return false;
  const keys = Object.keys(block);
  return keys.length === 1 && Object.hasOwn(RESULT_BLOCKS, keys[0]) && RESULT_BLOCKS[keys[0]](block[keys[0]]);
};

const validResult = (result) => {
  if (!isObject(result)) return false;
  const optional = (key) => result[key] === undefined || isString(result[key]);
  if (result.view === "browser") {
    return onlyKeys(result, ["view", "url", "title", "blocks"]) && isString(result.url) && optional("title") && Array.isArray(result.blocks) && result.blocks.every(validResultBlock);
  }
  if (result.view === "terminal") {
    return (
      onlyKeys(result, ["view", "title", "prompt", "lines", "where", "os"]) &&
      optional("title") &&
      optional("prompt") &&
      strings(result.lines) &&
      (result.os === undefined || OSES.includes(result.os)) &&
      (result.where === undefined || validWhere(result.where))
    );
  }
  return false;
};

export function validateLesson(lesson) {
  const id = lesson && typeof lesson.id === "string" && lesson.id !== "" ? lesson.id : "(no id)";
  const errors = [];
  const err = (message) => errors.push(`${id}: ${message}`);

  if (id === "(no id)") err("id is required");
  if (typeof lesson?.number !== "number") err("number is required");
  for (const field of ["title", "track", "summary"]) {
    if (blank(lesson?.[field])) err(`${field} is required`);
  }
  if (!KINDS.includes(lesson?.kind)) err("kind must be 'lab', 'exercise' or 'walkthrough'");

  const nodes = lesson?.diagram?.nodes;
  const nodeIds = new Set();
  if (!Array.isArray(nodes) || nodes.length === 0) {
    err("diagram.nodes is required");
  } else {
    for (const n of nodes) {
      nodeIds.add(n.id);
      if (!NODE_KINDS.includes(n.kind)) err(`node '${n.id}' kind '${n.kind}' is unknown`);
    }
  }
  const links = lesson?.diagram?.links ?? [];
  if (!Array.isArray(links)) err("diagram.links must be a list");
  (Array.isArray(links) ? links : []).forEach((link, i) => {
    for (const end of ["from", "to"]) {
      if (!nodeIds.has(link?.[end])) err(`diagram link ${i} ${end} '${link?.[end]}' is not a node`);
    }
    if (!LINK_MEDIA.includes(link?.medium)) err(`diagram link ${i} medium must be one of ${LINK_MEDIA.join(", ")}`);
  });

  const steps = lesson?.steps;
  if (!Array.isArray(steps) || steps.length === 0) {
    err("steps must not be empty");
  } else {
    steps.forEach((step, i) => {
      const check = (field, ref) => {
        if (!nodeIds.has(ref)) err(`step ${i} ${field} '${ref}' is not a node`);
      };
      if (step.title !== undefined && (typeof step.title !== "string" || step.title.length > 14)) {
        err(`step ${i} title must be 14 characters or fewer`);
      }
      if (step.facts !== undefined && !validFacts(step.facts)) {
        err(`step ${i} facts must be a list of { label, value }`);
      }
      if (step.detail !== undefined) {
        blockErrors(step.detail, `step ${i} detail`, err, true);
        const badWhere = Array.isArray(step.detail) && step.detail.some((b) => isObject(b) && b.where !== undefined && !validWhere(b.where));
        if (badWhere) err(`step ${i} where must be host or device:<name>`);
      }
      if (step.http !== undefined && !validHttp(step.http)) {
        err(`step ${i} http must have request, server or response text`);
      }
      if (Array.isArray(step.result)) {
        const oses = step.result.map((r) => r?.os);
        const ok = step.result.length > 0 && step.result.every((r) => r?.view === "terminal" && validResult(r) && r.os) && new Set(oses).size === oses.length;
        if (!ok) err(`step ${i} result list needs terminal views with different os values`);
      } else if (step.result !== undefined && !validResult(step.result)) err(`step ${i} result is invalid`);
      for (const ref of step.show ?? []) check("show", ref);
      for (const ref of step.highlight ?? []) check("highlight", ref);
      if (step.flow) {
        check("flow.from", step.flow.from);
        check("flow.to", step.flow.to);
      }
    });
  }

  if (lesson?.learn !== undefined && (!Array.isArray(lesson.learn) || lesson.learn.some(blank))) {
    err("learn must be a list of strings");
  }

  if (lesson?.intro !== undefined) blockErrors(lesson.intro, "intro", err);

  const hasChecklist = Array.isArray(lesson?.checklist) && lesson.checklist.length > 0;
  if (lesson?.kind === "walkthrough" && lesson.lab !== undefined) err("kind 'walkthrough' must not have a lab");
  if (lesson?.kind === "exercise" && !hasChecklist) err("kind 'exercise' needs a checklist");
  if (lesson?.kind === "lab") {
    if (!hasChecklist) err("kind 'lab' needs a checklist");
    labErrors(lesson.lab, err);
  }
  if (lesson?.code !== undefined && !validCodePair(lesson.code)) err("code must have before, after and explanation");

  const seenItems = new Set();
  for (const item of lesson?.checklist ?? []) {
    if (seenItems.has(item.id)) err(`duplicate checklist id '${item.id}'`);
    seenItems.add(item.id);
    if (item.expect !== undefined) {
      if (item.expect?.where !== undefined && !validWhere(item.expect.where)) err(`checklist item '${item.id}' expect where must be host or device:<name>`);
      else if (!(item.expect?.view === "terminal" && validResult(item.expect))) err(`checklist item '${item.id}' expect must be a terminal view`);
    }
  }

  return errors;
}

const validSource = (v) => isObject(v) && onlyKeys(v, ["lang", "source", "title"]) && CODE_LANGS.includes(v.lang) && isString(v.source) && (v.title === undefined || isString(v.title));

const validCodePair = (code) =>
  isObject(code) && onlyKeys(code, ["before", "after", "explanation"]) && validSource(code.before) && validSource(code.after) && !blank(code.explanation);

function labErrors(lab, err) {
  const devices = Array.isArray(lab?.devices) ? lab.devices : [];
  const links = Array.isArray(lab?.links) ? lab.links : [];
  if (devices.length === 0) err("lab.devices must not be empty");
  if (links.length === 0) err("lab.links must not be empty");
  const names = new Set();
  devices.forEach((device, i) => {
    if (blank(device?.name) || blank(device?.model)) err(`lab device ${i} needs a name and a model`);
    else names.add(device.name);
  });
  links.forEach((link, i) => {
    for (const end of ["from", "to"]) {
      if (!names.has(link?.[end])) err(`lab link ${i} ${end} '${link?.[end]}' is not a lab device`);
    }
    for (const port of ["fromPort", "toPort"]) {
      if (blank(link?.[port])) err(`lab link ${i} ${port} is required`);
    }
    if (!CABLES.includes(link?.cable)) err(`lab link ${i} cable must be one of ${CABLES.join(", ")}`);
  });
}
