<script>
    import { add } from './calculator';

    let a = $state(0);
    let b = $state(0);
    let result = $state(0);

    function calculate() {
        result = add(a, b);
    }
</script>

<input type="number" bind:value={a} />
<input type="number" bind:value={b} />

<button onclick={calculate}>Calculate</button>

<h1>{result}</h1>