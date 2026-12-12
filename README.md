<a href="https://whiteye.in">
  <picture>
    <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="assets/night.png">
    <source media="(prefers-reduced-motion: reduce)" srcset="assets/day.png">
    <source media="(prefers-color-scheme: dark)" srcset="assets/night.gif">
    <img src="assets/day.gif" alt="Aaryan Singh · Assam, India. A train crosses the Brahmaputra behind a yellow station sign." width="100%">
  </picture>
</a>

I’m **Aaryan**, founding engineer at [LinkMe](https://link.me). I dropped out of Waterloo to build software full time.

I contribute to [Atuin](https://github.com/atuinsh/atuin/pull/4171), [Podman Desktop](https://github.com/podman-desktop/podman-desktop/pull/19300) and [WebTUI](https://github.com/webtui/webtui/pull/41).

I built [Morse](https://github.com/maskjelly/morse) so I could close my laptop without killing a running agent. When I reconnect, I can ask a second agent what I missed.

### Two experiments in Rust

**[rushort](https://github.com/maskjelly/rushort)** peaked at [16.8M redirects/s](https://whiteye.in/blog/16m-rps-rust-url-shortener) on my M4 Pro over loopback. Without HTTP pipelining, the median was 165k. I fixed a bug that let the benchmark pass even if every request returned a 500.

**[instantKV](https://github.com/maskjelly/instantKV)** retrieved [95.13% of the relevant sessions](https://instantkv.com/benchmarks/) in its top ten results on LongMemEval-S. Using those sessions, GPT-6 Luna answered 426 of 500 questions correctly.

[whiteye.in](https://whiteye.in) &nbsp; · &nbsp; [Writing](https://whiteye.in/blog) &nbsp; · &nbsp; [Résumé](https://whiteye.in/resume) &nbsp; · &nbsp; [Email](mailto:aaryan@whiteye.in)

<sub>The train runs on [my website](https://whiteye.in) too. Tap the sky for fireworks.</sub>
