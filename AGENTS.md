<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the scroll ruler in the shared shell as a fixed, pointer-transparent edge annotation so existing page layouts remain untouched.
- Keep Process presentation and comparison controls in focused client components with public-folder placeholder imagery; this avoids server dependencies and keeps interaction lightweight.
- Keep visit introduction and pointer tracking in independent client-effect shell components; use session storage only for the ephemeral per-tab introduction flag, not portfolio data.
- Draw mechanical dividers with CSS in absolute boundary overlays so section dimensions and existing content stay unchanged.

- Serve all site images from root-relative public-folder paths, matching filename case and extensions exactly; this keeps the portfolio independent of hosted asset pointers.
