# type-samples
A place to find and contribute examples of typographic features in text, especially from non-Latin scripts.

**Please do not use the issues in this repo to discuss typographic features.** Each issue should just be a referenceable storage location for one image. Any comments below that image and its metadata should only refer to the image itself (eg. suitability, clarification, etc), and not lead to a general discussion about the feature illustrated. Those discussions should be moved elsewhere.

## How to find a sample
Use the **[Visual Index](https://www.w3.org/International/type-samples/)**, or just work directly with [the GitHub issues list](https://github.com/w3c/type-samples/issues), applying appropriate labels to filter the items.

The [Contributors page](https://www.w3.org/International/type-samples/contributors.html) groups samples by the GitHub user who opened each issue.


## How to submit an image
In the [Visual Index](https://www.w3.org/International/type-samples/), select **submit a sample**. Choose the script, enter a language tag, describe each feature and give the source. Select **Continue to GitHub** to open a draft with the title and metadata filled in. Replace the first line of the issue body with one image, keep the metadata below it and submit the issue.

To fill in the title and metadata manually, open a [Submit a sample issue](https://github.com/w3c/type-samples/issues/new?template=submit-a-sample.md) for each image. No pull request is needed.

By submitting an image you indicate that you agree to be bound by the stipulations in [CONTRIBUTING.md](https://github.com/w3c/type-samples/blob/gh-pages/CONTRIBUTING.md). The repo is moderated.  If an image submission is accepted, the moderator will add the labels that make the issue visible in the index, but may edit the title and body text you provided before doing so.


### The issue title

Replace the template title with the script and language tags, a colon, and one or more space-separated index labels.

```
<script_tag> <lang_tag>: <index_label> [<more_index_labels>]
```

For example, a Hebrew sample showing two features could have this title:

```
hebr he: justification text_decoration
```

- Use the [BCP 47 subtag lookup](https://r12a.github.io/app-subtags/) to find the script (`hebr`) and language (`he`).
- Choose [index labels](https://github.com/w3c/type-samples/labels?q=i%3A) and omit the `i:` prefix. Keep any underscores.


### The issue body

Replace the introductory paragraph with **one image**. Drag and drop the image into the issue so it appears above the metadata.

Keep both lines of three hyphens. Add one `tag:` line for each index label in the title. Follow each label with a short description of the feature. Give the source on the `source:` line and include a link for online sources.

After the image, use the following syntax:

```
---
tag: <index_label> <short_description>
[possibly more lines like that just above]
source: <description of the source of the image, and a link for online resources>
---
```

For example:
```
---
tag: fonts Oblique-styled text leaning to the left.
tag: abbrev Heh with joining form and extended baseline in date.
source: Asharq al Awsat, p1, 12 Dec 1994
---
```

There must be the same number of tag lines as there are index labels in the title. Each tag line must have **only one** index label.

Descriptions should be short and succinct, like titles. They should indicate what the image illustrates.

### After submission

GitHub checks issues labeled `pending` when they are opened, marked pending, edited or reopened. If the title, image or metadata needs correction, a bot posts a checklist. Edit the original issue to run the check again. The bot updates its comment when the format passes. A W3C staff member still review the image and source before adding index labels.

You can add descriptive text in comments below, if really needed.  It's also helpful to provide a text transcription of the content in the image for those who want to create tests, so that they can copy and paste the text.

A W3C staff member will review the submission and may edit the title or body. If accepted, they will apply the GitHub labels that make the sample discoverable in the Visual Index.

**Note:** This compilation is made available under the [Software and Document License](http://www.w3.org/Consortium/Legal/copyright-software). W3C makes no copyright assertions about the status of user-contributed images.

## Adding a script

The list of scripts appears in two places:

1. The repository's [GitHub labels](https://github.com/w3c/type-samples/labels?q=s%3A), where script labels begin with `s:`.
2. The `script` list in [`index-data/filter-options.js`](index-data/filter-options.js), which supplies the page's **Filter by script** menu.

These lists do not update each other automatically. Whenever a script is added, update both lists.

To add a script:

1. Create its GitHub label, such as `s:yiii` for Yi.
2. In `index-data/filter-options.js`, find the `script` list. Copy a nearby line and change its `value`, English name, and translations. The `value` must exactly match the part of the GitHub label after `s:`.

GitHub automatically runs the check script labels test whenever either list changes. If the two lists differ, the test reports which entry is missing and where it needs to be added. A failed test immediately after changing the first list is expected; it will pass after the matching change is made and merged.

Contributors who use Node.js can optionally run the check using:

```sh
node scripts/check-script-labels.mjs
```
