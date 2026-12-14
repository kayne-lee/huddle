import { describe, expect, it } from "vitest";

import { isPrivateAddress, isPrivateHost } from "./net";

describe("isPrivateAddress", () => {
  it.each(["127.0.0.1", "10.1.2.3", "172.16.0.1", "192.168.1.1", "169.254.169.254", "0.0.0.0", "100.64.0.1"])(
    "rejects %s",
    (address) => expect(isPrivateAddress(address)).toBe(true),
  );

  it.each(["::1", "::", "fc00::1", "fd12:3456::1", "fe80::1", "::ffff:127.0.0.1"])("rejects %s", (address) =>
    expect(isPrivateAddress(address)).toBe(true),
  );

  it.each(["8.8.8.8", "1.1.1.1", "2606:4700:4700::1111"])("allows %s", (address) =>
    expect(isPrivateAddress(address)).toBe(false),
  );

  it("rejects values that are not addresses", () => {
    expect(isPrivateAddress("example.com")).toBe(true);
  });
});

describe("isPrivateHost", () => {
  it.each(["localhost", "printer.local", "db.internal", "127.0.0.1", "[::1]"])("rejects %s", (host) =>
    expect(isPrivateHost(host)).toBe(true),
  );

  it("allows a public name", () => {
    expect(isPrivateHost("example.com")).toBe(false);
  });
});
