def decide(required, results):
    required = list(required)
    if not required or len(set(required)) != len(required):
        raise ValueError("required checks must be unique and non-empty")
    found = {}
    for name, outcome in results:
        if name in found:
            raise ValueError("duplicate result")
        found[name] = outcome
    failures = [name for name in required if found.get(name) != "pass"]
    return not failures, failures
