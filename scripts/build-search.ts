import { articles, pitfalls, projects } from "../.velite";
import { buildSearchIndex } from "../lib/search";

buildSearchIndex(articles, pitfalls, projects);
